package cl.duoc.acuachile.config;

import cl.duoc.acuachile.security.JwtAuthenticationFilter;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.List;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http, JwtAuthenticationFilter jwtFilter) throws Exception {
        http
                .cors(Customizer.withDefaults())
                .csrf(csrf -> csrf.disable())
                .sessionManagement(sm -> sm.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers(
                                "/swagger-ui/**",
                                "/swagger-ui.html",
                                "/v3/api-docs/**",
                                "/api/auth/**"
                        ).permitAll()
                        .requestMatchers(HttpMethod.GET, "/api/ofertas/**").permitAll()
                        .requestMatchers(HttpMethod.POST, "/api/postulaciones/**").permitAll()
                        .requestMatchers(HttpMethod.POST, "/api/ofertas/**", "/api/ofertas")
                            .hasRole("ANALISTA_RECLUTAMIENTO")
                        .requestMatchers(HttpMethod.PUT, "/api/ofertas/**")
                            .hasRole("ANALISTA_RECLUTAMIENTO")
                        .requestMatchers(HttpMethod.DELETE, "/api/ofertas/**")
                            .hasRole("ANALISTA_RECLUTAMIENTO")
                        .requestMatchers("/api/solicitudes/**")
                            .hasAnyRole("ANALISTA_RECLUTAMIENTO", "EVALUADOR")
                        .requestMatchers(HttpMethod.GET, "/api/postulaciones/**")
                            .hasAnyRole("ANALISTA_RECLUTAMIENTO", "EVALUADOR")
                        
                        .requestMatchers("/api/solicitudes/**")
                            .hasAnyRole("ANALISTA_RECLUTAMIENTO", "EVALUADOR")
                        .requestMatchers("/api/ia/**")
                            .hasAnyRole("ANALISTA_RECLUTAMIENTO", "EVALUADOR")
                        .requestMatchers(HttpMethod.GET, "/api/postulaciones/**")
                            .hasAnyRole("ANALISTA_RECLUTAMIENTO", "EVALUADOR")
                        .anyRequest().authenticated()
                )       
                .addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration config = new CorsConfiguration();
        config.setAllowedOriginPatterns(List.of("*"));
        config.setAllowedMethods(List.of("GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"));
        config.setAllowedHeaders(List.of("*"));

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);
        return source;
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}