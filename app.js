var express = require("express");
var path = require("path");
var indexRouter = require("./routes/index");
var usersRouter = require("./routes/users");

var app = express();



// view engine setup
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.static(path.join(__dirname, "node_modules")));
// routes

app.use("/", indexRouter);
app.use("/users", usersRouter);

app.get("/contact-us", function (req, res) {
  res.render("contact-us", {});
});

app.get("/about-us", function (req, res) {
  res.render("about-us", {});
});

app.get("/faqs", function (req, res) {
  res.render("faqs", {});
});

app.get("/gallery", function (req, res) {
  res.render("gallery", {});
});

app.get("/services/pre-wedding-shoot", function (req, res) {
  res.render("services/pre-wedding-shoot", {});
});

app.get("/services/wedding-photography-videography", function (req, res) {
  res.render("services/wedding-photography-videography", {});
});

app.get("/services/maternity-shoot", function (req, res) {
  res.render("services/maternity-shoot", {});
});

app.get("/services/birthday-celebration-coverage", function (req, res) {
  res.render("services/birthday-celebration-coverage", {});
});

app.get("/services/personalized-song-video", function (req, res) {
  res.render("services/personalized-song-video", {});
});

app.get("/services/product-shoot", function (req, res) {
  res.render("services/product-shoot", {});
});

app.get("/services/corporate-events", function (req, res) {
  res.render("services/corporate-events", {});
});

app.get("/services/showroom-cafe-launch", function (req, res) {
  res.render("services/showroom-cafe-launch", {});
});

// contact-form Ajax
app.post("/contact-form", async function (req, res) {
  try {
    // console.log("Form data received:", req.body);

    const params = {
      Destination: {
        ToAddresses: ["no-reply@triggrsweb.com "],
      },
      Message: {
        Body: {
          Html: {
            Charset: "UTF-8",
            Data: `<html>
            <body>
              <h1>New Enquiry from ${req.body.fullname}</h1>
              <ul>
                <li><strong>Full Name:</strong> ${req.body.fullname}</li>
                <li><strong>Email:</strong> ${req.body.email}</li>
                <li><strong>Mobile:</strong> ${req.body.mobile}</li>
                <li><strong>Service Interested In:</strong> ${req.body.service}</li>
                <li><strong>Additional Details:</strong> ${req.body.message}</li>
              </ul>
              <br>
              <p>Best regards,<br>Website Contact Form</p>
            </body>
            </html>`,
          },
        },
        Subject: {
          Charset: "UTF-8",
          Data: "New Enquiry from",
        },
      },
      Source: "<studio@gmail.com>",
    };

    // Send email using async/await
    const command = new SendEmailCommand(params);
    const data = await ses.send(command);

    console.log("Email sent successfully:", data.MessageId);
    res.json({ status: 200, msg: "Form successfully submitted" });
  } catch (err) {
    console.log("Error sending email:", err);
    res.json({ status: 500, msg: "Contact form not submitted" });
  }
});

app.listen(process.env.PORT || 124, () => {
  console.log("Working on port", process.env.PORT || 124);
});
