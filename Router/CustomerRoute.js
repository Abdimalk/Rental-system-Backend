// const express = require("express");
// const CustomerController = require("../Controller/CustomerControler");
// const imageUpload = require("../middleware/imageupload");
// const Router = express.Router();
// Router.post("/customers", imageUpload.single("image"), CustomerController.createCustomer);
// Router.get("/customers", CustomerController.getCustomers);
// Router.get("/customers/:id", CustomerController.getCustomerById);
// Router.put("/customers/:id", imageUpload.single("image"), CustomerController.updateCustomer);
// Router.delete("/customers/:id", CustomerController.deleteCustomer);
// Router.get("/total/customers", CustomerController.TotalCustomers);


// module.exports = Router;


const express = require("express");
const CustomerController = require("../Controller/CustomerController");
const { isAuthenticated } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/create/customers", CustomerController.createCustomer);
router.post("/login/customer" , CustomerController.Customerlogin)
router.get("/read/customer" , CustomerController.getcustomers)
router.get("/readsingle/customers/:id", CustomerController.getCustomerById);
router.put("/update/customers/:id", CustomerController.updateCustomer);
router.delete("/delete/customers/:id", CustomerController.deleteCustomer);
router.get("/total/customers", CustomerController.TotalCustomers);



module.exports = router;


// other routes can be added hereRouter.get("/customers", CustomerController.getCustomers);