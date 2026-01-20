import { Box, Button, Container, TextField, Typography } from "@mui/material";
import React, { useState } from "react";
import { addDataApi } from "../services/Allapi";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import "./Home.css";
const Home = () => {
  const navigate = useNavigate();
  const [employeeDetails, setEmployeeDetails] = useState({
    fullName: "",
    dept: "",
    age: "",
    emplId: "",
    salary: "",
  });
  // console.log(employeeDetails)

  const onAddEmplDetails = async () => {
    try {
      if (
        employeeDetails.fullName == "" ||
        employeeDetails.dept == "" ||
        employeeDetails.age == "" ||
        employeeDetails.emplId == "" ||
        employeeDetails.salary == ""
      ) {
        Swal.fire({
          title: "Fill",
          text: "Please fill the form",
          icon: "question",
        });
      } else {
        let apiRes = await addDataApi(employeeDetails);
        if (apiRes.status == 201) {
          Swal.fire({
            title: "Success!",
            text: "Sucessfully Added",
            icon: "success",
          });

          navigate("/history");
        } else {
          Swal.fire({
            title: "Failed",
            text: "Something went wromg while on adding data",
            icon: "error",
          });
        }
      }
    } catch (error) {
      Swal.fire({
        title: "Failed",
        text: "Something went wromg while on adding data",
        icon: "error",
      });
      // console.log(error);
    }
  };

  return (
    <div className="banner-sec">
      <Container>
        <Box className="row py-5">
          <Box className="col-md-6 text-center">
            <div className="box1">
              <Typography variant="h5" className="fw-bold">
                Employee Details Form
              </Typography>

              <TextField
                onChange={(e) =>
                  setEmployeeDetails({
                    ...employeeDetails,
                    fullName: e.target.value,
                  })
                }
                value={employeeDetails.fullName}
                className="w-100"
                id="standard-basic"
                label="Full Name"
                variant="standard"
              />
              <TextField
                onChange={(e) =>
                  setEmployeeDetails({
                    ...employeeDetails,
                    dept: e.target.value,
                  })
                }
                value={employeeDetails.dept}
                className="w-100"
                id="standard-basic"
                label="Department"
                variant="standard"
              />
              <TextField
                onChange={(e) =>
                  setEmployeeDetails({
                    ...employeeDetails,
                    age: e.target.value,
                  })
                }
                value={employeeDetails.age}
                className="w-100"
                id="standard-basic"
                label="Age"
                variant="standard"
              />
              <TextField
                onChange={(e) =>
                  setEmployeeDetails({
                    ...employeeDetails,
                    emplId: e.target.value,
                  })
                }
                value={employeeDetails.emplId}
                className="w-100"
                id="standard-basic"
                label="Employee Id"
                variant="standard"
              />

              <TextField
                onChange={(e) =>
                  setEmployeeDetails({
                    ...employeeDetails,
                    salary: e.target.value,
                  })
                }
                value={employeeDetails.salary}
                className="w-100"
                id="standard-basic"
                label="Salary"
                variant="standard"
              />
              <Button
                onClick={onAddEmplDetails}
                variant="contained"
                className="mt-5"
              >
                Add
              </Button>
            </div>
          </Box>
          <Box className="col-md-6"></Box>
        </Box>
      </Container>
    </div>
  );
};

export default Home;
