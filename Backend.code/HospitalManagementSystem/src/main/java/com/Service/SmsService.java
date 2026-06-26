//package com.Service;
//import org.springframework.stereotype.Service;
//import java.net.HttpURLConnection;
//import java.net.URL;
//import java.io.OutputStream;
//
//@Service
//public class SmsService {
//
//    public void sendSms(String number, String message) {
//        try {
//            String apiKey = "K3X9Hdv0S4oFOI8U5xirwmTAfpujZlJ2LBMhQqkbReN6aGcVzCR1S5cYlLI0rKe7GNVMg4AhxQqkzB3i"; // 🔥 यहां अपना API KEY डालो
//
//            String data = "sender_id=FSTSMS&message=" + message +
//                          "&language=english&route=p&numbers=" + number;
//
//            URL url = new URL("https://www.fast2sms.com/dev/bulkV2");
//            HttpURLConnection conn = (HttpURLConnection) url.openConnection();
//
//            conn.setRequestMethod("POST");
//            conn.setRequestProperty("authorization", apiKey);
//            conn.setDoOutput(true);
//
//            OutputStream os = conn.getOutputStream();
//            os.write(data.getBytes());
//            os.flush();
//            os.close();
//
//            int responseCode = conn.getResponseCode();
//            System.out.println("SMS Sent Response Code: " + responseCode);
//
//        } catch (Exception e) {
//            e.printStackTrace();
//        }
//    }
//}