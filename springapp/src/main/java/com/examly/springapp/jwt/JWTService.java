package com.examly.springapp.jwt;

import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import java.nio.charset.StandardCharsets;
import java.security.Key;

import org.springframework.stereotype.Service;

import com.examly.springapp.model.Doctor;
import com.examly.springapp.model.Patient;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.JwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;

@Service
public class JWTService {

    private static final long EXPIRATION_TIME = 86400000; 
    String secretKey = "En_peru_pragatheesh_na_adine_irupen_Thadukave_mudiyathu";
    private final Key key = Keys.hmacShaKeyFor(secretKey.getBytes(StandardCharsets.UTF_8));
    public String extractUsername(String token) {
        return extractAllClaims(token).getSubject();
    }
    
    public Claims extractAllClaims(String token) {
        return Jwts.parserBuilder()
                .setSigningKey(key)
                .build()
                .parseClaimsJws(token)
                .getBody();
    }
    
    public String generateToken1(Doctor user) {
        Map<String, Object> claims = new HashMap<>();
        claims.put("role", "Doctor");
        claims.put("email", user.getEmail());
        
        return Jwts.builder()
        .setClaims(claims)
        .setSubject(user.getEmail())
        .setIssuedAt(new Date())
        .setExpiration(new Date(System.currentTimeMillis() + EXPIRATION_TIME))
        .signWith(key, SignatureAlgorithm.HS256)
        .compact();
       
    }
    public  String generateToken2(Patient user) {
        Map<String, Object> claims = new HashMap<>();
        claims.put("role","Patient");
        claims.put("email", user.getEmail());
        
        return Jwts.builder()
        .setClaims(claims)
        .setSubject(user.getEmail())
        .setIssuedAt(new Date())
        .setExpiration(new Date(System.currentTimeMillis() + EXPIRATION_TIME))
        .signWith(key, SignatureAlgorithm.HS256)
        .compact();
       
    }
    
    
    public boolean validateToken(String token) {
        System.out.println(token);
        try {
            if (token == null || token.isEmpty()) {
                return false;
            }
            else {
                return true;
            }
        } catch (JwtException e) {
            return false; 
        }
    }
}