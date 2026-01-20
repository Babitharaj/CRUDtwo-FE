import React, { useEffect, useState } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { deleteDataApi, editDataApi, getDataApi } from "../services/Allapi";
import { Box, Container, TextField, Typography } from "@mui/material";
import Swal from "sweetalert2";
import Button from "@mui/material/Button";
import Modal from "@mui/material/Modal";

const History = () => {
  const [userData, setUserData] = useState([]);

  const [editData, setEditData] = useState([
    {
      fullName: "",
      dept: "",
      age: "",
      emplId: "",
      salary: "",
    },
  ]);

  const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: 400,
    bgcolor: "background.paper",
    border: "2px solid #000",
    boxShadow: 24,
    p: 4,
  };

  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  useEffect(() => {
    getAllEmpData();
  }, []);

  const getAllEmpData = async () => {
    try {
      let apiResponse = await getDataApi();

      if (apiResponse.status == 200) {
        setUserData(apiResponse.data);
      } else {
        Swal.fire({
          title: "Error Occured",
          text: "Something Went Wrong while adding",
          icon: "error",
        });
      }
    } catch (error) {
      Swal.fire({
        title: "Error Occured",
        text: "Something Went Wrong while adding",
        icon: "error",
      });
    }
  };

  const onDeleteEmp = async (id) => {
    try {
      let apiResp = await deleteDataApi(id);

      if (apiResp.status == 200) {
        Swal.fire({
          title: "Delete",
          text: "Successfully Deleted",
          icon: "success",
        });

        getAllEmpData();
      } else {
        Swal.fire({
          title: "Error Occured",
          text: "Something Went Wrong while Delete Data",
          icon: "error",
        });
      }
    } catch (error) {
      Swal.fire({
        title: "Error Occured",
        text: "Something Went Wrong while Delete Data",
        icon: "error",
      });
    }
  };

  const onEditClick = async () => {
    try {
      let apiResp = await editDataApi(editData.id, editData);
      if (apiResp.status == 200) {
        Swal.fire({
          title: "Edited",
          text: "Suceessfully Edited",
          icon: "success",
        });
        getAllEmpData();
        handleClose();
      } else {
        Swal.fire({
          title: "Error Occured",
          text: "Something Went Wrong while Editing",
          icon: "error",
        });
      }
    } catch (error) {
      Swal.fire({
        title: "Error Occured",
        text: "Something Went Wrong while Editing",
        icon: "error",
      });
    }
  };

  return (
    <Container>
      <Box className="text-center my-2">
        <Typography variant="h5" className="fw-bold">
          Employee Details Data
        </Typography>
      </Box>
      <Box className="d-flex justify-content-center text-light">
        {userData.length > 0 ? (
          <TableContainer component={Paper} className="bg-secondary text-light">
            <Table sx={{ minWidth: 650 }} aria-label="simple table">
              <TableHead>
                <TableRow>
                  <TableCell>Sl No.</TableCell>
                  <TableCell align="right">Full Name</TableCell>
                  <TableCell align="right">Dept</TableCell>
                  <TableCell align="right">Age</TableCell>
                  <TableCell align="right">Employee Id</TableCell>
                  <TableCell align="right">Salary</TableCell>
                  <TableCell align="center">Options</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {userData.map((eachEmpl, index) => (
                  <TableRow key={index}>
                    <TableCell component="th" scope="row">
                      {index + 1}
                    </TableCell>
                    <TableCell align="right">{eachEmpl.fullName}</TableCell>
                    <TableCell align="right">{eachEmpl.dept}</TableCell>
                    <TableCell align="right">{eachEmpl.age}</TableCell>
                    <TableCell align="right">{eachEmpl.emplId}</TableCell>
                    <TableCell align="right">{eachEmpl.salary}</TableCell>
                    <TableCell align="right">
                      <button
                        className="btn btn-warning me-2"
                        onClick={() => {
                          setEditData(eachEmpl);
                          handleOpen();
                        }}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-danger"
                        onClick={() => onDeleteEmp(eachEmpl.id)}
                      >
                        Delete
                      </button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        ) : (
          <Typography variant="h5" className="text-cenetr">
            No Data Found
          </Typography>
        )}

        <Modal
          open={open}
          onClose={handleClose}
          aria-labelledby="modal-modal-title"
          aria-describedby="modal-modal-description"
        >
          <Box sx={style}>
            <Typography
              id="modal-modal-title"
              variant="h6"
              component="h2"
              className="text-center"
            >
              Edit Student details
            </Typography>
            <Box className="row d-flex justify-content-center my-2">
              <div className="text-center my-2">
                <TextField
                  onChange={(e) =>
                    setEditData({ ...editData, fullName: e.target.value })
                  }
                  value={editData.fullName}
                  className="w-100"
                  id="standard-basic"
                  label="Full Name"
                  variant="standard"
                />
                <TextField
                  onChange={(e) =>
                    setEditData({ ...editData, dept: e.target.value })
                  }
                  value={editData.dept}
                  className="w-100"
                  id="standard-basic"
                  label="Dept"
                  variant="standard"
                />
                <TextField
                  onChange={(e) =>
                    setEditData({ ...editData, age: e.target.value })
                  }
                  value={editData.age}
                  className="w-100"
                  id="standard-basic"
                  label="Age"
                  variant="standard"
                />
                <TextField
                  onChange={(e) =>
                    setEditData({ ...editData, emplId: e.target.value })
                  }
                  value={editData.emplId}
                  className="w-100"
                  id="standard-basic"
                  label="Employee ID"
                  variant="standard"
                />
                <TextField
                  onChange={(e) =>
                    setEditData({ ...editData, salary: e.target.value })
                  }
                  value={editData.salary}
                  className="w-100"
                  id="standard-basic"
                  label="Salary"
                  variant="standard"
                />
              </div>
            </Box>

            <div className="text-center mt-2">
              <Button onClick={handleClose} variant="contained" className="m-2">
                Cancel
              </Button>
              <Button onClick={onEditClick} variant="contained">
                Submit
              </Button>
            </div>
          </Box>
        </Modal>
      </Box>
    </Container>
  );
};

export default History;
