// "dotenv/config" ek side-effect import hai jo import hote hi env vars load kar deta hai.
// Isse guarantee milti hai ki neeche ke imports (db.js, app.js aur unke andar ke sendEmail.js jaisi
// files) execute hone se PEHLE hi process.env ready ho chuka ho.
import "dotenv/config";

import connectDB from "./config/db.js";
import app from "./app.js";

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
});
