package com.lostandfound.Repository;

import com.lostandfound.DTO.MailSender;

public interface MailSenderRepo {
    String sendSimpleMail(MailSender data);
}
