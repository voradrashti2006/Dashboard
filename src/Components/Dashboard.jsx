
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import DashboardIcon from '@mui/icons-material/Dashboard';
import AutoAwesomeMotionIcon from '@mui/icons-material/AutoAwesomeMotion';
import PixIcon from '@mui/icons-material/Pix';
import HelpIcon from '@mui/icons-material/Help';
import PolicyIcon from '@mui/icons-material/Policy';
import AssignmentIndIcon from '@mui/icons-material/AssignmentInd';
import SettingsApplicationsIcon from '@mui/icons-material/SettingsApplications';
import Grid from '@mui/material/Grid';
// import PersonIcon from '@mui/icons-material/Person';
// import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
// import PanoramaFishEyeIcon from '@mui/icons-material/PanoramaFishEye';
// import GroupIcon from '@mui/icons-material/Group';
import React, { useState } from "react";
import Logo from '../../src/Img/Logo.png'
import './UserManagement.css'
import SearchIcon from '@mui/icons-material/Search';



function Dashboard() {
    const [openSidebar, setOpenSidebar] = useState(false);


    
const [inputVal, setInputVal] = useState("");
const [taskList, setTaskList] = useState([])

// ============ Input Value get =======
const handleChange = (e) =>{
   setInputVal(e.target.value)
} 
console.log(inputVal, '----Iputvalu')


// ======== Save function ======

const handalSave=()=>{
  if(inputVal.trim() === "")return
   setTaskList([...taskList, inputVal ].reverse());
   setInputVal("")
}

console.log(taskList, '------tasklist')

    return (
        <>

            <Box sx={{ flexGrow: 1 }}>
                <Grid container spacing={2}>
                    <Grid size={3}>
                        <Box className={`sidebar ${openSidebar ? "open" : ""}`}>
                            <button className="close-btn" onClick={() => setOpenSidebar(false)}>
                                ✕
                            </button>

                            <ul className="menu">
                                <li className="active"><DashboardIcon className="icon" />Dashboard</li>
                                <li><AutoAwesomeMotionIcon className="icon" />User Management</li>
                                <li><PixIcon className="icon" />Icons Management</li>
                                <li><HelpIcon className="icon" />Subscription Management</li>
                                <li><PolicyIcon className="icon" />Content Management</li>
                                <li><AssignmentIndIcon className="icon" />Feedback & Suggestions</li>
                                <li><SettingsApplicationsIcon className="icon" />Settings</li>
                            </ul>

                        </Box>

                        {openSidebar && (
                            <div className="overlay" onClick={() => setOpenSidebar(false)}></div>
                        )}
                        <Box className="header">
                            <button className="hamburger" onClick={() => setOpenSidebar(true)}>
                                ☰
                            </button>
                        </Box>
                    </Grid>

                    <Grid size={9}>
                        <Box className="header">
                            <Typography variant="h2" className="logo">
                                User Management
                            </Typography>
                            <Box className="profile">
                                <img src={Logo} alt="" />
                                <p className="p-name">Hello, John</p>
                                <p className="p-role">Admin</p>
                            </Box>
                        </Box>
                        <Box className="add-user">
                            <Box className="user-Logo">
                                <h2>Add New User</h2>
                            </Box>
                            {/* હેડિંગ્સ માટેનો સેક્શન */}
                            <Box className="user-text header-row">
                                <h5 className="col-id">User ID</h5>
                                <h5 className="col-name">Name</h5>
                                <h5 className="col-email">Email Address</h5>
                                <h5 className="col-plan">Subscription Plan</h5>
                                <h5 className="col-status">Account Status</h5>
                                <h5 className="col-date">Joined Date</h5>
                                <h5 className="col-action">Actions</h5>
                            </Box>

                            {/* ઇનપુટ ફીલ્ડ્સ માટેનો સેક્શન */}
                            <Box className="user-input input-row">
                              
                                <input type="text" className="col-id" placeholder='id' onChange={handleChange} value={inputVal} />
                                <input type="text" className="col-name" placeholder='Name' onChange={handleChange} value={inputVal} />
                                <input type="email" className="col-email" placeholder='Email Address' onChange={handleChange} value={inputVal} />

                                {/* સબ્સ્ક્રિપ્શન પ્લાન ડ્રોપડાઉન */}
                                <select className="col-plan">
                                    <option value="basic">Monthly</option>
                                    <option value="premium">Quarterly</option>
                                    <option value="premium">Half-Yearly</option>
                                    <option value="premium">Yearly / Annual</option>
                                </select>

                                {/* એકાઉન્ટ સ્ટેટસ ડ્રોપડાઉન */}
                                <select className="col-status">
                                    <option value="pending">Pending</option>
                                    <option value="active">Active</option>
                                </select>

                                {/* જોઈન્ડ ડેટ કેલેન્ડર */}
                                <input type="date" className="col-date" defaultValue="2026-11-02" onChange={handleChange} value={inputVal} />

                                {/* સેવ બટન */}
                                <button className="col-action save-btn" onClick={handalSave}>Save</button>
                            </Box>
                        </Box>
                        <Box className="Directory">

                            <Box className="Directory-header">
                                <h2>User Directory</h2>

                                <Box className="search-section">
                                    <Box className="search-box">
                                        <input type="text" placeholder="Global Search" />
                                        <span className="search-icon"><SearchIcon /></span>
                                    </Box>

                                    <button>Save and Add To List</button>
                                </Box>
                            </Box>

                            <div className="table-container">
                                <table className="user-table">
                                    <thead>
                                        <tr>
                                            <th>User ID</th>
                                            <th>Name</th>
                                            <th>Email Address</th>
                                            <th>Subscription Plan</th>
                                            <th>Account Status</th>
                                            <th>Joined Date</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {/* Row 1 */}
                                        <tr>
                                            <td>1</td>
                                            <td><input type="text" className="table-input" value="Tom Brown" readOnly /></td>
                                            <td><input type="text" className="table-input" value="tom@example.com" readOnly /></td>
                                            <td>
                                                <select className="table-select" defaultValue="Basic" disabled>
                                                    <option value="Basic">Basic</option>
                                                </select>
                                            </td>
                                            <td>
                                                <select className="table-select" defaultValue="Active" disabled>
                                                    <option value="Active">Active</option>
                                                </select>
                                            </td>
                                            <td><input type="text" className="table-input" value="02-11-12-23" readOnly /></td>
                                            <td>
                                                <div className="action-buttons">
                                                    <button className="btn-edit">Edit</button>
                                                    <button className="btn-delete">Delete</button>
                                                </div>
                                            </td>
                                        </tr>

                                        {/* Row 2 */}
                                        <tr>
                                            <td>2</td>
                                            <td><input type="text" className="table-input" value="Redy Smith" readOnly /></td>
                                            <td><input type="text" className="table-input" value="redy@example.cor" readOnly /></td>
                                            <td>
                                                <select className="table-select" defaultValue="Premium" disabled>
                                                    <option value="Premium">Premium</option>
                                                </select>
                                            </td>
                                            <td>
                                                <select className="table-select" defaultValue="Pending" disabled>
                                                    <option value="Pending">Pending</option>
                                                </select>
                                            </td>
                                            <td><input type="text" className="table-input" value="02-11-12-23" readOnly /></td>
                                            <td>
                                                <div className="action-buttons">
                                                    <button className="btn-edit">Edit</button>
                                                    <button className="btn-delete">Delete</button>
                                                </div>
                                            </td>
                                        </tr>

                                        {/* Row 3 */}
                                        <tr>
                                            <td>3</td>
                                            <td><input type="text" className="table-input" value="John Doe" readOnly /></td>
                                            <td><input type="text" className="table-input" value="john@example.cor" readOnly /></td>
                                            <td>
                                                <select className="table-select" defaultValue="Free" disabled>
                                                    <option value="Free">Free</option>
                                                </select>
                                            </td>
                                            <td>
                                                <select className="table-select" defaultValue="Active" disabled>
                                                    <option value="Active">Active</option>
                                                </select>
                                            </td>
                                            <td><input type="text" className="table-input" value="02-11-12-23" readOnly /></td>
                                            <td>
                                                <div className="action-buttons">
                                                    <button className="btn-edit">Edit</button>
                                                    <button className="btn-delete">Delete</button>
                                                </div>
                                            </td>
                                        </tr>

                                        {/* Row 4 */}
                                        <tr>
                                            <td>4</td>
                                            <td><input type="text" className="table-input" value="John Cena" readOnly /></td>
                                            <td><input type="text" className="table-input" value="john@example.cor" readOnly /></td>
                                            <td>
                                                <select className="table-select" defaultValue="Free" disabled>
                                                    <option value="Free">Free</option>
                                                </select>
                                            </td>
                                            <td>
                                                <select className="table-select" defaultValue="Suspended" disabled>
                                                    <option value="Suspended">Suspended</option>
                                                </select>
                                            </td>
                                            <td><input type="text" className="table-input" value="02-11-12-23" readOnly /></td>
                                            <td>
                                                <div className="action-buttons">
                                                    <button className="btn-edit">Edit</button>
                                                    <button className="btn-delete">Delete</button>
                                                </div>
                                            </td>
                                        </tr>

                                        {/* છેલ્લી રો - ઇનપુટ રો (તમારા કોડ મુજબની ડિઝાઇન) */}
                                        <tr className="input-row">
                                            <td><input type="text" className="table-input col-id" placeholder="id" /></td>
                                            <td><input type="text" className="table-input" placeholder="Name" /></td>
                                            <td><input type="email" className="table-input" placeholder="Email Address" /></td>
                                            <td>
                                                <select className="table-select highlight-select" defaultValue="basic">
                                                    <option value="basic">Monthly</option>
                                                    <option value="premium">Quarterly</option>
                                                    <option value="premium">Half-Yearly</option>
                                                    <option value="premium">Yearly / Annual</option>
                                                </select>
                                            </td>
                                            <td>
                                                <select className="table-select highlight-select" defaultValue="pending">
                                                    <option value="pending">Pending</option>
                                                    <option value="active">Active</option>
                                                </select>
                                            </td>
                                            <td><input type="date" className="table-input" defaultValue="2026-11-02" /></td>
                                            <td><button class="btn-save">Save</button></td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </Box>
                    </Grid>
                </Grid>
            </Box>





        </>
    );
}

export default Dashboard;












