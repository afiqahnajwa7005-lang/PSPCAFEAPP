$(document).ready(function () {
    $("#btnSubmit").click(function () {
    
        let name = $("#custName").val();
        let phone = $("#phoneNum").val();
        let food = $("#foodItem").val();
        let qty = parseInt($("#quantity").val());
        let dine = $("#dineOption").val();

        // Validation
        if (name === "") { alert("Customer Name cannot be empty."); return; }
        if (phone === "") { alert("Phone Number cannot be empty."); return; }
        if (isNaN(qty) || qty <= 0) { alert("Quantity must be more than 0."); return; }
        if (!food || !dine) { alert("Please select food and dine option."); return; }

        //  Harga Makanan
        let price = 0;
        if (food === "Fried Rice") price = 6.00;
        else if (food === "Chicken Burger") price = 5.50;
        else if (food === "Sandwich") price = 4.00;

        // Pengiraan Subtotal
        let subtotal = price * qty;

        //  Kadar Diskaun
        let discRate = 0;
        if (qty >= 3 && qty <= 5) discRate = 0.05;
        else if (qty > 5) discRate = 0.10;

        let discAmt = subtotal * discRate;
        let totalPay = subtotal - discAmt;

        // Cas Bungkusan
        let packCharge = (dine === "Take Away") ? 0.50 : 0.00;
        let finalPay = totalPay + packCharge;

        //  Papar Output
        let outputHTML = `
            <p><strong>Customer Name:</strong> ${name}</p>
            <p><strong>Phone Number:</strong> ${phone}</p>
            <p><strong>Food Item:</strong> ${food}</p>
            <p><strong>Quantity:</strong> ${qty}</p>
            <p><strong>Food Price:</strong> RM ${price.toFixed(2)}</p>
            <p><strong>Subtotal:</strong> RM ${subtotal.toFixed(2)}</p>
            <p><strong>Discount Amount:</strong> RM ${discAmt.toFixed(2)}</p>
            <p><strong>Total Payment:</strong> RM ${totalPay.toFixed(2)}</p>
            <p><strong>Packaging Charge:</strong> RM ${packCharge.toFixed(2)}</p>
            <hr>
            <p class="h5"><strong>Final Payment:</strong> <span class="badge bg-success">RM ${finalPay.toFixed(2)}</span></p>
        `;

        $("#message").text("Order processed successfully.").removeClass("d-none");
        $("#output").html(outputHTML);
        $("#outputSection").slideDown();
    });

    // jQuery Toggle Event
    $("#btnToggle").click(function () {
        $("#outputSection").toggle();
    });
});