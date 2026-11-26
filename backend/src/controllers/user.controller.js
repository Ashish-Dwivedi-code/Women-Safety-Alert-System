import { User } from "../models/user.model.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asynchandler } from "../utils/asyncHandler.js";
import { SOS } from "../models/SOS.model.js";
import { Incident } from "../models/Incident.model.js";
import { Journey } from "../models/journey.model.js";
import jwt from "jsonwebtoken"


const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax"
};


const generateAccessAndRefreshTokens = async (userId) => {
    try {
        const user = await User.findById(userId)
        const accessToken = user.generateAccessToken()
        const refreshToken = user.generateRefreshToken()

        user.refreshToken = refreshToken
        await user.save({ validateBeforeSave: false })

        // wapas kr do 
        return { accessToken, refreshToken }

    } catch (error) {
        throw new ApiError(500, "something went wrong while generating access and refresh token")
    }
}



const registerUser = asynchandler(async (req, res) => {

    // get user details from frontend
    const { name, email, phone, password, trustedContacts } = req.body

    // check validation
    if (
        [name, email, phone, password].some((field) => !field || !field.trim())
    ) {
        throw new ApiError(400, "All Fields are required")
    }

    //check if user exists with this name and email
    const existedUser = await User.findOne({
        $or: [{ name }, { email }]
    })

    if (existedUser) {
        throw new ApiError(409, "User with email or name already exists")
    }
    console.log(existedUser)

    // create user object - create entry in db
    const user = await User.create({
        name,
        email,
        password,
        phone,
        trustedContacts
    })

    //remove password and refresh token field from response
    const createdUser = await User.findById(user._id).select("-password -refreshToken")

    console.log(createdUser)

    //check for user creation 
    if (!createdUser) {
        throw new ApiError(500, "something went wrong during registering the user")
    }

    return res.status(201).json(
        new ApiResponse(201, createdUser, "User registered successfully")
    )
})

const loginUser = asynchandler(async (req, res) => {

    //extract data from req.body
    const { name, email, password } = req.body

    //atleast one is mandatory
    if ((!email && !name) || !password) {
        throw new ApiError(400, "username or Password is required")
    }

    //find user from database either by name or email
    const user = await User.findOne(email ? { email } : { name })

    if (!user) {
        throw new ApiError(404, " user does not exist")
    }

    // if user finds then check for correct password

    const isPasswordValid = await user.isPasswordCorrect(password)

    if (!isPasswordValid) {
        throw new ApiError
            (401, "Invalid user credentials")
    }

    // then generate access token and refresh token 

    const { accessToken, refreshToken } = await generateAccessAndRefreshTokens(user._id)

    const loggedInUser = await User.findById(user._id).select("-password -refreshToken")

    return res
        .status(200)
        .cookie("accessToken", accessToken, cookieOptions)
        .cookie("refreshToken", refreshToken, cookieOptions)
        .json(
            new ApiResponse(
                200,
                {
                    user: {
                        _id: loggedInUser._id,
                        name: loggedInUser.name,
                        email: loggedInUser.email,
                        role: loggedInUser.role
            },
            accessToken,
            refreshToken
        },
        "User logged in successfully"
    )
        )
})

const logoutUser = asynchandler(async (req, res) => {
    await User.findByIdAndUpdate(
        req.user._id,
        {
            $set: {
                refreshToken: null
            }
        },
        {
            new: true
        }
    )

    return res
        .status(200)
        .clearCookie("accessToken", cookieOptions)
        .clearCookie("refreshToken", cookieOptions)
        .json(
            new ApiResponse(
                200,
                {},
                "User logged out successfully"
            )
        )
})

const refreshAccessToken = asynchandler(async (req, res) => {
    const incomingRefreshToken = req.cookies.refreshToken || req.body.refreshToken

    if (!incomingRefreshToken) {
        throw new ApiError(401, "unauthorized request")
    }

    try {
        const decodedToken = jwt.verify(
            incomingRefreshToken,
            process.env.REFRESH_TOKEN_SECRET,
        )
    
        const user = await User.findById(decodedToken?._id)
    
        if (!user) {
            throw new ApiError(401, "invalid refresh Token")
        }
    
        if (incomingRefreshToken != user?.refreshToken) {
            throw new ApiError(401, "refresh token is expired or used")
        }
    
        const { accessToken, refreshToken: newRefreshToken } = await generateAccessAndRefreshTokens(user._id)
    
        return res
            .status(200)
            .cookie("accessToken", accessToken, cookieOptions)
            .cookie("refreshToken", newRefreshToken, cookieOptions)
            .json(
                new ApiResponse(
                    200,
                    { accessToken, refreshToken: newRefreshToken },
                    "access token refreshed"
                )
            )
    } catch (error) {
        if (error instanceof ApiError) throw error;

        throw new ApiError(401, error?.message ||
            "invalid refresh token"
        )
    }

})

const changeCurrentPassword = asynchandler(async(req,res)=> {
    const{oldPassword,newPassword} = req.body;

    // you add confirm password also
    const user = await User.findById(req.user?._id)

    const isPasswordCorrect = await user.isPasswordCorrect(oldPassword)

    if(!isPasswordCorrect) {
        throw new ApiError(400,"Invalid old password")
    }


    user.password = newPassword
    await user.save({validateBeforeSave:false})

    return res
    .status(200)
    .json(new ApiResponse(200,{},"Password changed successfully"))
})

const getCurrentUser = asynchandler(async(req,res)=> {
    return res
    .status(200)
    .json(
    new ApiResponse(
        200,
        req.user,
        "Current user fetched successfully"
    )
)
})

const updateAccountDetails = asynchandler(async (req,res) => {

    const { name, email, phone } = req.body

    const update = {}
    if (name !== undefined) update.name = name
    if (email !== undefined) update.email = email
    if (phone !== undefined) update.phone = phone

    if (Object.keys(update).length === 0) {
        throw new ApiError(400,"At least one field is required")
    }

    const user = await User.findByIdAndUpdate(
        req.user?._id,
        {
            $set: update
        },
        {
            new: true,
            runValidators: true
        }
    ).select("-password -refreshToken")

    return res
    .status(200)
    .json(
        new ApiResponse(
            200,
            user,
            "Account details updated successfully"
        )
    )

})

const addTrustedContact = asynchandler(async (req, res) => {

    const { trustedContacts } = req.body;

    console.log(trustedContacts)
    if (!trustedContacts || trustedContacts.length === 0) {
        throw new ApiError(
            400,
            "Contacts are required"
        );
    }

    const user = await User.findById(req.user._id);

    if (!user) {
        throw new ApiError(404, "User not found");
    }

    if (user.trustedContacts.length + trustedContacts.length > 5) {
        throw new ApiError(
            400,
            "Maximum 5 trusted contacts allowed"
        );
    }

    user.trustedContacts.push(...trustedContacts);

    await user.save();

    return res.status(200).json(
        new ApiResponse(
            200,
            user.trustedContacts,
            "Trusted contacts added successfully"
        )
    );
});

const getTrustedContacts = asynchandler(async (req, res) => {

    const user = await User.findById(req.user._id)
        .select("trustedContacts");

    if (!user) {
        throw new ApiError(404, "User not found");
    }

    console.log(user);
    console.log(user.trustedContacts);

    return res.status(200).json(
        new ApiResponse(
            200,
            user.trustedContacts,
            "Trusted contacts fetched successfully"
        )
    );
});

const removeTrustedContact = asynchandler(async (req, res) => {

    const { contactId } = req.params;

    const user = await User.findById(req.user._id);

    if (!user) {
        throw new ApiError(404, "User not found");
    }

    const contact = user.trustedContacts.id(contactId);

    if (!contact) {
        throw new ApiError(
            404,
            "Trusted contact not found"
        );
    }

    contact.deleteOne();

    await user.save();

    return res.status(200).json(
        new ApiResponse(
            200,
            user.trustedContacts,
            "Trusted contact removed successfully"
        )
    );
});

const updateTrustedContact = asynchandler(async (req, res) => {

    const { name, phone } = req.body;

    if (!name || !phone) {
        throw new ApiError(
            400,
            "Name and phone are required"
        );
    }

    const user = await User.findById(req.user._id);

    if (!user) {
        throw new ApiError(
            404,
            "User not found"
        );
    }

    const contact = user.trustedContacts.id(req.params.contactId);

    if (!contact) {
        throw new ApiError(
            404,
            "Trusted contact not found"
        );
    }

    contact.name = name;
    contact.phone = phone;

    await user.save();

    return res.status(200).json(
        new ApiResponse(
            200,
            contact,
            "Trusted contact updated successfully"
        )
    );

});

const deleteAccount = asynchandler(async (req, res) => {

    const userId = req.user._id;

    // Delete SOS history
    await SOS.deleteMany({
        user: userId
    });

    // Delete incidents
    await Incident.deleteMany({
        user: userId
    });

    // Delete journeys
    await Journey.deleteMany({
        user: userId
    });

    // Delete user
    await User.findByIdAndDelete(userId);

    return res
        .status(200)
        .clearCookie("accessToken", cookieOptions)
        .clearCookie("refreshToken", cookieOptions)
        .json(
            new ApiResponse(
                200,
                {},
                "Account deleted successfully"
            )
        );
});



export {
    registerUser,
    loginUser,
    logoutUser,
    refreshAccessToken,
    changeCurrentPassword,
    getCurrentUser,
    updateAccountDetails,
    addTrustedContact,
    getTrustedContacts,
    removeTrustedContact,
    deleteAccount,
    updateTrustedContact
}