
import session from "express-session";

// export const globalRequestLoggingMW = (req, res, next) => {
//     let sessionUser = "Non-Authenticated";
//     if (req.session.member) {
//         if (req.session.member["membershipLevel"] == "member") {
//             sessionUser = "Authenticated Member";
//         } else {
//             sessionUser = "Authenticated Manager";
//         }
//     }
//     console.log("[" + new Date().toUTCString() + "]: "+ req.method + " " + req.path + " (" + sessionUser + ")"); 
//     // [Sun, 14 Apr 2019 23:56:06 GMT]: GET / (Non-Authenticated)

//     // [Sun, 14 Apr 2019 23:56:14 GMT]: POST /signin (Non-Authenticated)

//     // [Sun, 14 Apr 2019 23:56:19 GMT]: GET /member (Authenticated Manager)

//     // [Sun, 14 Apr 2019 23:56:44 GMT]: GET / (Authenticated Member)
//     next();
// };
