
// // import express from "express";

// // import {
// //   createRegistration, getRegistrations,updateRegistration,deleteRegistration
// // } from "../controllers/registrationController.js";

// // import {
// //   registrationSchema
// // } from "../validators/registrationValidator.js";

// // import validateMiddleware from "../middleware/validateMiddleware.js";

// // const router = express.Router();

// // router.post(
// //   "/",
// //   validateMiddleware(registrationSchema),
// //   createRegistration
// // );

// // router.get('/',getRegistrations)

// // router.patch("/:id", updateRegistration)

// // // router.delete()
// // router.delete("/:id", deleteRegistration)
// // export default router;


// import express from "express";

// import {
//   createRegistration,
//   getRegistrations,
//   updateRegistration,
//   deleteRegistration
// } from "../controllers/registrationController.js";

// import {
//   registrationSchema,
//   updateRegistrationSchema
// } from "../validators/registrationValidator.js";

// import validateMiddleware from "../middleware/validateMiddleware.js";

// const router = express.Router();

// router.post("/", validateMiddleware(registrationSchema), createRegistration);

// router.get("/", getRegistrations);

// router.patch("/:id", validateMiddleware(updateRegistrationSchema), updateRegistration);

// router.delete("/:id", deleteRegistration);

// export default router;

import express from "express";

import {
  createRegistration,
  getRegistrations,
  getMyProfile,
  updateRegistration,
  deleteRegistration
} from "../controllers/registrationController.js";

import {
  registrationSchema,
  updateRegistrationSchema
} from "../validators/registrationValidator.js";

import validateMiddleware from "../middleware/validateMiddleware.js";
import profileAuth from "../middleware/profileAuth.js";

const router = express.Router();

router.post("/", validateMiddleware(registrationSchema), createRegistration);

router.get("/", getRegistrations);

router.get("/me", profileAuth, getMyProfile);

router.patch(
  "/me",
  profileAuth,
  validateMiddleware(updateRegistrationSchema),
  updateRegistration
);

router.delete("/me", profileAuth, deleteRegistration);

export default router;