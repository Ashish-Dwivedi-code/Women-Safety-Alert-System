import { Router} from "express"
import  { loginUser,
        logoutUser,
        refreshAccessToken,
        registerUser,
        getCurrentUser,
        updateAccountDetails,
        changeCurrentPassword,
        addTrustedContact,
        getTrustedContacts,
        removeTrustedContact,
        deleteAccount,
        updateTrustedContact
    }  from "../controllers/user.controller.js";


import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = Router();

/* Basic Routes */
router.route("/register").post(registerUser)

router.route("/login").post(loginUser)

// secured routes --> 
router.route("/logout").post(verifyJWT, logoutUser)
router.route("/refresh-token").post(refreshAccessToken)

/*  User Profile Routes */

router.route("/current-user")
    .get(verifyJWT, getCurrentUser);

router.route("/update-account")
    .patch(verifyJWT, updateAccountDetails);

router.route("/change-password")
    .patch(verifyJWT, changeCurrentPassword);


/*  Trusted Contacts Routes */

router.route("/trusted-contacts")
    .post(verifyJWT, addTrustedContact)
    .get(verifyJWT, getTrustedContacts);

router.route("/trusted-contacts/:contactId")
    .patch(verifyJWT, updateTrustedContact)
    .delete(verifyJWT, removeTrustedContact);

/*  Delete Account */

router.route("/delete-account")
    .delete(verifyJWT, deleteAccount);





export default router