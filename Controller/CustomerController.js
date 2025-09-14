
// ✅ Create Customer
// const createCustomer = async (req, res) => {
//   try {
//     const newCustomer = new Customer({
//       name: req.body.name,
//       email: req.body.email,
//       phone: req.body.phone,
//       password: req.body.password,
//       gender: req.body.gender,
//       // image: req.file ? req.file.filename : null, // Handle image
//     });

//     const savedCustomer = await newCustomer.save();
//     res.status(201).json({ success: true, message: "Customer added", data: savedCustomer });
//   } catch (error) {
//     res.status(500).json({ success: false, message: "Error adding customer", error });
//   }
// };



const CustomerModel = require("../Model/CustomerModel");
const bcrypt = require("bcrypt");

const createCustomer = async (req, res) => {
  try {
    // console.log("Request body:", req.body); // debug

    const { name, email, phone, address, password } = req.body;

    // check if email exists
    const checkEmail = await CustomerModel.findOne({ email });
    if (checkEmail) {
      return res.status(409).send({error: "Email already exists" });
    }

    // hash password
    const hashPassword = await bcrypt.hash(password, 10);

    // create customer
    const newCustomer = await CustomerModel({
      name,
      email,
      phone, // ensure number
      address,
      password: hashPassword,
    });

    const savedCustomer = await newCustomer.save();
    // console.log("Saved customer:", savedCustomer);
    if(savedCustomer){
      res.send(savedCustomer)
    }
  } catch (error) {
    console.error("Controller error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// customer login
const Customerlogin = async (req, res) => {
    try {
        const { email, password } = req.body // make sure its the same as the schema

        //check email 
        const checkemail = await CustomerModel.findOne({ email })  // always dont forget the "Await"
        if (!checkemail) {
            res.status(500).send({ error: "invalid email" })
        } // this tells us that already there was registration and by the time someone is loging in this fucntion makes sure that the email is already an exisiting email

        // check password
        const checkpassword = await bcrypt.compare(password, checkemail.password)  // always dont forget the "Await"  // this used to compare the password from the customers registration
        if (!checkpassword) {
            res.status(500).send({ error: "invalid password" })
        }  // this tells us that already there was registration and by the time someone is loging in this fucntion makes sure that the password is already an exisiting password

        res.send({
            massage: "login succesfully",
            customer: {
                name: checkemail.name,
                email: checkemail.email,
                phone: checkemail.phone,
                address: checkemail.address,
            }
        })

    } catch (error) {
        res.status(400).json({ error: "server error" })
    }
}
//read customers
const getcustomers = async (req ,res) => {
  const readcustomers = await CustomerModel.find()
  if(readcustomers){
    res.send(readcustomers)
  }
}
// ✅ Get Single Customer
const getCustomerById = async (req, res) => {
  try {
    const customer = await CustomerModel.findById(req.params.id);
    if (!customer) return res.status(404).json({ message: "Customer not found" });

    res.status(200).json(customer);
  } catch (error) {
    res.status(500).json({ message: "Error fetching customer", error });
  }
};

// // ✅ Update Customer
const updateCustomer = async (req, res) => {
  try {
    const updatedData = {
      name: req.body.name,
      email: req.body.email,
      phone: req.body.phone,
      password: req.body.password,
      gender: req.body.gender,
      image: req.file ? req.file.filename : req.body.image, // Update image if new one is uploaded
    };

    const updatedCustomer = await CustomerModel.findByIdAndUpdate(req.params.id, updatedData, { new: true });
    if (!updatedCustomer) return res.status(404).json({ message: "Customer not found" });

    res.status(200).json({ message: "Customer updated", data: updatedCustomer });
  } catch (error) {
    res.status(500).json({ message: "Error updating customer", error });
  }
};
// // ✅ Delete Customer
const deleteCustomer = async (req, res) => {
  try {
    const customer = await CustomerModel.findByIdAndDelete(req.params.id);
    if (!customer) return res.status(404).json({ message: "Customer not found" });

    res.status(200).json({ message: "Customer deleted" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting customer", error });
  }
};

const TotalCustomers = async (req, res) => {
  try {
    const total = await CustomerModel.find().countDocuments(); // ✅ Corrected
    res.status(200).json({ success: true, total });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error fetching total customers", error: error.message });
  }
};

module.exports = { createCustomer ,Customerlogin ,getcustomers ,getCustomerById ,updateCustomer ,deleteCustomer ,TotalCustomers};








// module.exports = { createCustomer, getCustomers, getCustomerById, updateCustomer, deleteCustomer, TotalCustomers };








// const readCustomer = async (req, res) => {
//     try {
//         const readData = await productModel.find()
//         res.status(200).json(readData);
//     } catch (error) {
//         console.error(error);
//         res.status(500).json({ error: "Server error" });
//     }
// };





// // Read single product by ID
// const ReadSingleData = async (req, res) => {
//     try {
//         const GetSingleData = await productModel.findById( req.params.id);
//         if (!GetSingleData) {
//             return res.status(404).json({ error: "Product not found" });
//         }
//         res.status(200).json(GetSingleData);
//     } catch (error) {
//         console.error(error);
//         res.status(500).json({ error: "Server error" });
//     }
// };

// // Update product by ID
// const UpdateData = async (req, res) => {
//     try {
//         const updatedProduct = await productModel.findByIdAndUpdate(
//             req.params.id,
//             {
//                 $set: {
//                     prName: req.body.prName,
//                     description: req.body.description,
//                     price: req.body.price,
//                     category: req.body.category,
//                     image: req.file ? req.file.filename : undefined // Only update image if a new one is uploaded
//                 }
//             },
//         //     { new: true, runValidators: true } // Returns updated document and applies validation
//         );

//         if (!updatedProduct) {
//             return res.status(404).json({ error: "Product not found" });
//         }

//         res.status(200).json({ message: "Update successful", updatedProduct });
//     } catch (error) {
//         console.error(error);
//         res.status(500).json({ error: "Server error" });
//     }
// };


// //delete

// const DeleteData = async (req, res) => {
//     try {
//         const removedata = await productModel.deleteOne({ _id: req.params.id });

//         if (removedata.deletedCount === 0) {
//             return res.status(404).json({ error: "Product not found" });
//         }

//         res.status(200).json({ message: "Deleted successfully" });
//     } catch (error) {
//         console.error(error);
//         res.status(500).json({ error: "Server error" });
//     }
// };

// module.exports = { RegisterProduct, readProduct, ReadSingleData, UpdateData , DeleteData, readProduct2};

















































