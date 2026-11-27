package cl.duoc.acuachile.controller;

import cl.duoc.acuachile.entity.Usuario;
import cl.duoc.acuachile.repository.UsuarioRepository;
import cl.duoc.acuachile.security.JwtService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.lang.reflect.Method;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final UsuarioRepository usuarioRepository;
    private final JwtService jwtService;
    private final PasswordEncoder passwordEncoder;

    public AuthController(
            UsuarioRepository usuarioRepository,
            JwtService jwtService,
            PasswordEncoder passwordEncoder
    ) {
        this.usuarioRepository = usuarioRepository;
        this.jwtService = jwtService;
        this.passwordEncoder = passwordEncoder;
    }

    public record LoginRequest(String correo, String password) {}

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        if (request == null || request.correo() == null || request.correo().isBlank()
                || request.password() == null || request.password().isBlank()) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("error", "Debes ingresar correo y contraseña"));
        }

        Usuario usuario = usuarioRepository.findAll().stream()
                .filter(u -> u.getCorreo() != null && u.getCorreo().equalsIgnoreCase(request.correo().trim()))
                .findFirst()
                .orElse(null);

        if (usuario == null || !isUsuarioActivo(usuario)) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("error", "Credenciales inválidas o usuario inactivo"));
        }

        String hashGuardado = obtenerPasswordHash(usuario);
        if (hashGuardado != null && !hashGuardado.isBlank()) {
            boolean coincide = passwordEncoder.matches(request.password(), hashGuardado)
                    || request.password().equals(hashGuardado);
            if (!coincide) {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                        .body(Map.of("error", "Credenciales inválidas"));
            }
        }

        String token = jwtService.generateToken(usuario.getCorreo(), usuario.getRol());
        return ResponseEntity.ok(Map.of(
                "token", token,
                "usuario", Map.of(
                        "id", usuario.getId(),
                        "nombre", usuario.getNombre(),
                        "correo", usuario.getCorreo(),
                        "rol", usuario.getRol()
                )
        ));
    }

    private String obtenerPasswordHash(Usuario usuario) {
        for (String methodName : new String[]{"getPassword", "getContrasena"}) {
            try {
                Method m = usuario.getClass().getMethod(methodName);
                Object val = m.invoke(usuario);
                if (val instanceof String s) {
                    return s;
                }
            } catch (ReflectiveOperationException ignored) {
            }
        }
        return null;
    }

    private boolean isUsuarioActivo(Usuario usuario) {
        for (String methodName : new String[]{"isActivo", "getActivo"}) {
            try {
                Method m = usuario.getClass().getMethod(methodName);
                Object val = m.invoke(usuario);
                if (val instanceof Boolean b) {
                    return b;
                }
            } catch (ReflectiveOperationException ignored) {
            }
        }
        return true;
    }
}