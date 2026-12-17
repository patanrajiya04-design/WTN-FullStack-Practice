package com.wipro.student.config;

import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.stereotype.Component;

/**
 * Helper used inside @PreAuthorize expressions:  @authz.isOwner(authentication, #id)
 * A STUDENT may only see data of the student id stored in his or her own token.
 */
@Component("authz")
public class Authz {
    public boolean isOwner(Authentication authentication, Long studentId) {
        if (authentication != null && authentication.getPrincipal() instanceof Jwt jwt && studentId != null) {
            Object claim = jwt.getClaim("studentId");
            return claim instanceof Number n && n.longValue() == studentId;
        }
        return false;
    }
}
