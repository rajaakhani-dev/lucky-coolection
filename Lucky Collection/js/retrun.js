// ==================================================
// RETURNS
// ==================================================


// ==================================================
// ELEMENTS
// ==================================================

const returnForm =
    document.querySelector("#returnForm");

const returnOrderId =
    document.querySelector("#returnOrderId");

const returnReason =
    document.querySelector("#returnReason");

const returnMessage =
    document.querySelector("#returnMessage");

const returnError =
    document.querySelector("#returnError");

const returnSuccess =
    document.querySelector("#returnSuccess");


// ==================================================
// RETURN FORM
// ==================================================

returnForm.addEventListener(
    "submit",
    (event) => {

        event.preventDefault();


        // Clear messages

        returnError.textContent = "";

        returnSuccess.textContent = "";


        // ==================================================
        // GET VALUES
        // ==================================================

        const orderId =
            returnOrderId.value
                .trim();

        const reason =
            returnReason.value;

        const message =
            returnMessage.value
                .trim();


        // ==================================================
        // VALIDATION
        // ==================================================

        if (orderId === "") {

            returnError.textContent =
                "Please enter your Order ID.";

            return;
        }


        if (reason === "") {

            returnError.textContent =
                "Please select a return reason.";

            return;
        }


        if (message.length < 10) {

            returnError.textContent =
                "Please provide at least 10 characters about the issue.";

            return;
        }


        // ==================================================
        // GET EXISTING REQUESTS
        // ==================================================

        let returnRequests =
            JSON.parse(
                localStorage.getItem(
                    "returnRequests"
                )
            ) || [];


        // ==================================================
        // CREATE REQUEST
        // ==================================================

        const request = {

            id:
                "RET-" +
                Date.now(),

            orderId:
                orderId,

            reason:
                reason,

            message:
                message,

            status:
                "Pending",

            createdAt:
                new Date().toISOString()

        };


        // ==================================================
        // SAVE REQUEST
        // ==================================================

        returnRequests.push(request);


        localStorage.setItem(
            "returnRequests",
            JSON.stringify(
                returnRequests
            )
        );


        // ==================================================
        // SUCCESS
        // ==================================================

        returnSuccess.textContent =
            "Return request submitted successfully! Your request is pending review.";


        // ==================================================
        // RESET FORM
        // ==================================================

        returnForm.reset();


        console.log(
            "Return Request:",
            request
        );

    }
);