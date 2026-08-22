package com.panchayat.security;

import com.panchayat.entity.Citizen;
import com.panchayat.entity.User;
import com.panchayat.repository.CitizenRepository;
import com.panchayat.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AppUserDetailsService implements UserDetailsService {

    private final UserRepository userRepository;
    private final CitizenRepository citizenRepository;

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        // First check staff/admin/sarpanch users
        User user = userRepository.findByUsername(username).orElse(null);
        if (user != null) {
            return new AppUserPrincipal(user.getId(), user.getUsername(), user.getPassword(), user.getRole().name());
        }

        // Then check citizens
        Citizen citizen = citizenRepository.findByUsername(username)
                .orElseThrow(() -> new UsernameNotFoundException("User not found: " + username));
        return new AppUserPrincipal(citizen.getId(), citizen.getUsername(), citizen.getPassword(), "CITIZEN");
    }
}
