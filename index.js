const express = require("express");
const app = express();
const PORT = 3000;


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// start the server
app.listen(5000, "0.0.0.0", () => {
  console.log("Server started on port 5000");
});
