package com.Service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

import jakarta.mail.internet.MimeMessage;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailsender;

    public void sendEmail(String to, String msg) {
        try {
            MimeMessage message = mailsender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true);

            helper.setTo(to);
            helper.setSubject("Appointment Confirmation");

            helper.setText(msg, true); 

            mailsender.send(message);

            System.out.println("Email sent successfully to: " + to);

        } catch (Exception e) {
            System.out.println("Email failed: " + e.getMessage());
        }
    }
}