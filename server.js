import express from "express";
import path from "path";
import multer from "multer";
import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

const app = express();

const PORT = process.env.PORT || 8000;


// ===============================
// MIDDLEWARE
// ===============================

app.use(express.json());
app.use(express.urlencoded({ extended: true }));



// ===============================
// STATIC FILES
// ===============================

// public folder ke andar jo bhi hai
// browser usse directly access kar sakta hai.

app.use(express.static("public"));


// ===============================
// HOME PAGE
// ===============================

app.get("/", (req, res) => {

    res.sendFile(
        path.join(process.cwd(), "views", "index.html")
    );

});

// =========contact page=======================
app.get("/contact",(req,res)=>{
    res.sendFile(path.join(process.cwd(),"views","contactUs.html"));
});

//================Career page=========
app.get("/careers",(req,res)=>{
    res.sendFile(path.join(process.cwd(),"views","careers.html"));
});
// ===============================
// MULTER SE RAM/BUFFER MAI RESUME DAAL RAHE HAI
// ===============================

const upload = multer({
    storage: multer.memoryStorage(),

    limits: {
        fileSize: 5 * 1024 * 1024
    }
});
//====================NODEMAILER KU SHURU KR RHE H =========================
const transporter = nodemailer.createTransport({
    service: "gmail",

    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD
    }
});


//====================TEST EMAIL=========================
/*
app.get("/test-email", async (req, res) => {

    try {

        await transporter.sendMail({

            from: process.env.EMAIL_USER,

            to: process.env.EMAIL_USER,

            subject: "Velora Email Test",

            text: "Nodemailer is working successfully!"
        });

        res.send("Email sent successfully!");

    } catch (error) {

        console.error(error);

        res.status(500).send("Email failed.");

    }

});
*/
app.post("/careers", upload.single("resume"),
    async (req, res) => {

        try {

            const { name, email, position } = req.body;


            const resume = req.file;

            console.log(req.body);
            console.log(req.file);

            if (!resume) {
                return res.status(400).send("Resume is required.");
            }

            await transporter.sendMail({

                from: process.env.EMAIL_USER,

                to: process.env.EMAIL_USER,

                replyTo: email,

                subject: `New Career Application - ${position}`,

                html: `
                    <h2>New Career Application</h2>

                    <p>
                        <strong>Name:</strong> ${name}
                    </p>

                    <p>
                        <strong>Email:</strong> ${email}
                    </p>

                    <p>
                        <strong>Position:</strong> ${position}
                    </p>

                    <p>
                        A resume has been attached with this application.
                    </p>
                `,

               attachments: [
                            {
                                filename: resume.originalname,
                                content: resume.buffer
                            }
]
            });

            res.send(`
                <h1>Application Submitted Successfully!</h1>

                <p>
                    Thank you for applying at Velora.
                </p>
            `);

        } catch (error) {

            console.error(error);

            res
                .status(500)
                .send("Something went wrong while submitting your application.");

        }

    }
);
//==============SIGNUP PAGE================
app.get("/signup",(req,res)=>{
    res.sendFile(path.join(process.cwd(),"views","signup.html"));
});
//==============INDIVIDUAL SIGNUP PAGE================
app.get("/individual-signup",(req,res)=>{
    res.sendFile(path.join(process.cwd(),"views","individual-signup.html"));
});
//==============BUSINESS SIGNUP PAGE================
app.get("/business-signup",(req,res)=>{
    res.sendFile(path.join(process.cwd(),"views","business-signup.html"));
});
//==============LOGIN PAGE================
app.get("/login",(req,res)=>{
    res.sendFile(path.join(process.cwd(),"views","login.html"));
});
// ==========TRACK ORDER PAGE==============
app.get("/track-order", (req, res) => {
    res.sendFile( path.join( process.cwd(),"views","track-order.html" ));
});
app.post("/track-order", async (req, res) => {

    try {

        const { orderId } = req.body;

        const order = await Order.findOne({
            orderId: orderId
        });

        if (!order) {

            return res.status(404).send(
                "Order not found."
            );

        }

        console.log(order);

        res.send(order);

    } catch (error) {

        console.error(error);

        res.status(500).send(
            "Something went wrong."
        );

    }

});

// ==================REVIEW PAGE===========
app.get("/reviews", (req,res) =>
{
res.sendFile(path.join (process.cwd(),"views","review.html"));
});

// ===========SUGGESTIONS PAGE============
app.get("/suggestions", (req, res) => {

    res.sendFile(
        path.join(
            process.cwd(),
            "views",
            "suggestions.html"
        )
    );

});
app.post("/suggestions", async (req, res) => {

    try {

        const {
            name,
            email,
            category,
            suggestion
        } = req.body;


        await transporter.sendMail({

            from: process.env.EMAIL_USER,

            to: process.env.EMAIL_USER,

            replyTo: email,

            subject: `New Velora Suggestion - ${category}`,

            html: `
                <h2>New Suggestion for Velora</h2>

                <p>
                    <strong>Name:</strong>
                    ${name}
                </p>

                <p>
                    <strong>Email:</strong>
                    ${email}
                </p>

                <p>
                    <strong>Category:</strong>
                    ${category}
                </p>

                <hr>

                <h3>Suggestion</h3>

                <p>
                    ${suggestion}
                </p>
            `

        });


        res.send(`
            <!DOCTYPE html>

            <html>

            <head>
                <title>Suggestion Submitted</title>
            </head>

            <body
                style="
                    font-family: Arial;
                    text-align: center;
                    padding: 80px;
                "
            >

                <h1>
                    Thank You!
                </h1>

                <p>
                    Your suggestion has been sent
                    successfully to the Velora team.
                </p>

                <a href="/">
                    Back to Velora
                </a>

            </body>

            </html>
        `);


    } catch (error) {

        console.error(
            "Suggestion email error:",
            error
        );

        res
            .status(500)
            .send(
                "Something went wrong while sending your suggestion."
            );

    }

});
//===========ACCOUNT PAGE==================
app.get("/account", (req, res) => {
    res.sendFile(path.join(process.cwd(),"views","account.html"));
});
//===========SHOP PAGE=============
app.get("/shop", (req,res)=>
{
res.sendFile(path.join(process.cwd(),"views","shop.html"));
});
//==================CART PAGE============
app.get("/cart", (req,res)=>{
    res.sendFile(path.join(process.cwd(),"views","cart.html"));
});
// ===============================
// SERVER
// ===============================

app.listen(PORT, () => {

    console.log(
        `Velora server running at http://localhost:${PORT}`
    );

});