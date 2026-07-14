package com.acadion.backend.mail;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailSenderService {

    private final JavaMailSender mailSender;

    @Value("${app.mail.from}")
    private String from;

    public EmailSenderService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    public void sendOtpEmail(String to, String otp) {

        SimpleMailMessage message = new SimpleMailMessage();

        message.setFrom(from);
        message.setTo(to);

        message.setSubject("Acadion OTP Verification");

        message.setText(
                "Your OTP for Acadion account verification is: "
                        + otp
                        + "\n\nThis OTP is valid for 10 minutes."
        );

        mailSender.send(message);
    }
    public void sendApprovalEmail(String to) {

    SimpleMailMessage message = new SimpleMailMessage();

    message.setFrom(from);

    message.setTo(to);

    message.setSubject("Acadion Account Approved");

    message.setText(
            "Your Acadion account has been approved by admin.\n\n"
                    + "You can now login to the system."
    );

    mailSender.send(message);
}
public void sendRejectEmail(String to) {

    SimpleMailMessage message =
            new SimpleMailMessage();

    message.setFrom(from);

    message.setTo(to);

    message.setSubject(
            "Acadion Account Rejected"
    );

    message.setText(
            "Your Acadion registration "
            + "has been rejected by admin.\n\n"
            + "Please register again with "
            + "correct details."
    );

    mailSender.send(message);
}
}