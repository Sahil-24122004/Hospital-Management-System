package com.Controller;

import java.util.HashMap;
import java.util.Map;

import org.json.JSONObject;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RestController;

import com.razorpay.Order;
import com.razorpay.RazorpayClient;
import com.razorpay.RazorpayException;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class PaymentController {
 
	@PostMapping("/create-order")
	public Map<String, Object> createorder() throws RazorpayException {

	    RazorpayClient client = new RazorpayClient(
	            "rzp_test_SYaRTTG9NRtosQ",   //Api key Razorpay
	            "VrWgASAJ3zk0zZ2A6durhQOx"
	    );

	    JSONObject options = new JSONObject();
	    options.put("amount", 50000);
	    options.put("currency", "INR");
	    options.put("receipt", "txn_123");

	    Order order = client.orders.create(options);

	    // Proper JSON response
	    Map<String, Object> response = new HashMap<>();
	    response.put("id", order.get("id"));
	    response.put("amount", order.get("amount"));
	    response.put("currency", order.get("currency"));

	    System.out.println("ORDER: " + response);

	    return response;
	}
	
	
}
