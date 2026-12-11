package com.logitapi.controllers;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.Map;


import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.oauth2.jwt.JwsHeader;
import org.springframework.security.oauth2.jwt.JwtClaimsSet;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtEncoderParameters;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import com.logitapi.dtos.LoginRequest;
import com.logitapi.dtos.LoginResponse;
import com.logitapi.dtos.MeRequest;
import com.logitapi.dtos.RefreshTokenRequest;
import com.logitapi.dtos.RefreshTokenResponse;
import com.logitapi.dtos.RegisterRequest;
import com.logitapi.dtos.RegisterResponse;
import com.logitapi.dtos.UserRequest;
import com.logitapi.dtos.UserResponse;
import com.logitapi.entities.RefreshToken;
import com.logitapi.entities.User;
import com.logitapi.services.RefreshTokenService;
import com.logitapi.services.UserService;

import jakarta.validation.Valid;

@RestController 
@RequestMapping ("/auth")
public class AuthController {
    private final AuthenticationManager authManager;
    private final JwtEncoder jwtEncoder;
    private final JwtDecoder jwtDecoder;
    private final UserService userService;
    private final RefreshTokenService refreshTokenService;

    public AuthController(AuthenticationManager authManager, JwtEncoder jwtEncoder, UserService userService, RefreshTokenService refreshTokenService, JwtDecoder jwtDecoder) {
        this.authManager = authManager;
        this.jwtEncoder = jwtEncoder;
        this.jwtDecoder = jwtDecoder;
        this.userService = userService;
        this.refreshTokenService = refreshTokenService;
    }

    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public RegisterResponse register(@Valid @RequestBody RegisterRequest req) {
        UserRequest createUserRequest = new UserRequest(req.email(), req.password());
        UserResponse u = userService.create(createUserRequest);
        return new RegisterResponse(u);
    }

    @PostMapping("/login")
    public LoginResponse login(@Valid @RequestBody LoginRequest req) {
        Authentication auth;
        try {
            auth = authManager.authenticate(
                new UsernamePasswordAuthenticationToken(req.email(), req.password())
            );
        } catch (AuthenticationException ex) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid email or password");
        }

        User user = userService.getByEmail(auth.getName());

        Instant now = Instant.now();
        Instant expiresAt = now.plus(1, ChronoUnit.HOURS);

        JwtClaimsSet claims = JwtClaimsSet.builder()
            .subject(auth.getName())
            .claim("userId", user.getId())
            .issuedAt(now)
            .expiresAt(expiresAt)
            .build();
        
        JwsHeader header = JwsHeader.with(MacAlgorithm.HS256).build();
        String token = jwtEncoder.encode(JwtEncoderParameters.from(header, claims)).getTokenValue();

        String refreshToken = refreshTokenService.create(user.getEmail()).getToken();
        
        return new LoginResponse(token, "Bearer", ChronoUnit.SECONDS.between(now, expiresAt), refreshToken, UserResponse.from(user)); 
    }

    @PostMapping("/refresh")
    public RefreshTokenResponse refresh(@Valid @RequestBody RefreshTokenRequest req) {
        RefreshToken rt = refreshTokenService.verify(req.refreshToken());
        User user = rt.getUser();

        Instant now = Instant.now();
        Instant expiresAt = now.plus(7, ChronoUnit.DAYS);

        JwtClaimsSet claims = JwtClaimsSet.builder()
            .subject(user.getEmail())
            .claim("userId", user.getId())
            .issuedAt(now)
            .expiresAt(expiresAt)
            .build();
        
        JwsHeader header = JwsHeader.with(MacAlgorithm.HS256).build();
        String accessToken = jwtEncoder.encode(JwtEncoderParameters.from(header, claims)).getTokenValue();
        String refreshToken = rt.getToken();

        return new RefreshTokenResponse(accessToken, refreshToken);
    }

    @PostMapping("me")
    public UserResponse me(@AuthenticationPrincipal Jwt jwt) {
        User user = userService.getByEmail(jwt.getSubject());
        return UserResponse.from(user);
    }
}
