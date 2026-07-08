
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
// import DashboardIcon from '@mui/icons-material/Dashboard';
// import AutoAwesomeMotionIcon from '@mui/icons-material/AutoAwesomeMotion';
// import PixIcon from '@mui/icons-material/Pix';
// import HelpIcon from '@mui/icons-material/Help';
// import PolicyIcon from '@mui/icons-material/Policy';
// import AssignmentIndIcon from '@mui/icons-material/AssignmentInd';
// import SettingsApplicationsIcon from '@mui/icons-material/SettingsApplications';
import Grid from '@mui/material/Grid';
import PersonIcon from '@mui/icons-material/Person';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import PanoramaFishEyeIcon from '@mui/icons-material/PanoramaFishEye';
import GroupIcon from '@mui/icons-material/Group';
// import React, { useState } from "react";
import Logo from '../../src/Img/Logo.png'




function Dashboard() {
    // const [openSidebar, setOpenSidebar] = useState(false);

    return (
        <>

            <Box sx={{ flexGrow: 1 }}>
                <Grid container spacing={2}>
                    {/* <Grid size={3}>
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
                    </Grid> */}

                    <Grid size={9}>
                        <Box className="header">
                            <Typography variant="h2" className="logo">
                                Dashboard
                            </Typography>
                            <Box className="profile">
                                <img src={Logo} alt="" />
                                <p className="p-name">Hello, John</p>
                                <p className="p-role">Admin</p>
                            </Box>
                        </Box>

                        {/* Stats Cards */}
                        <Box className="stats">
                            <Box className="card">
                                <Typography variant="h3">1362</Typography>
                                <p>Total Users</p>
                            </Box>
                            <PersonIcon className="i" sx={{ color: '#005555', backgroundColor: '#E5F4FB' }}></PersonIcon>

                            <Box className="card">
                                <Typography variant="h3">496</Typography>
                                <p>New Sign-ups</p>
                            </Box>
                            <ArrowForwardIcon className="i" sx={{ color: '#F25351', backgroundColor: '#FEEEEE', }}></ArrowForwardIcon>

                            <Box className="card">
                                <Typography variant="h3">153</Typography>
                                <p>No. of Resume</p>
                            </Box>
                            <PanoramaFishEyeIcon className="i" sx={{ color: '#34C759', backgroundColor: '#EBF9EE' }}></PanoramaFishEyeIcon>

                            <Box className="card">
                                <Typography variant="h3">94</Typography>
                                <p>Active Subscriptions</p>
                            </Box>
                            <GroupIcon className="i" sx={{ color: '#FF9500', backgroundColor: '#FFF4E5' }}></GroupIcon>

                        </Box>

                        {/* Chart Placeholder  */}
                        <Box className="chart">

                            <Box className="chart-box">
                                <Box className="chart">
                                    <Box className="chart-header">
                                        <Typography variant="h3">User Growth</Typography>
                                        <select>
                                            <option>Monthly</option>
                                        </select>
                                    </Box>
                                    <Box className="chart-row">
                                        <Box className="y-axis">
                                            <span>2000</span>
                                            <span>1800</span>
                                            <span>1600</span>
                                            <span>1200</span>
                                            <span>800</span>
                                            <span>400</span>
                                        </Box>

                                        <Box className="bar-chart">
                                            {/* Each bar wrapper */}
                                            <Box className="bar-item">
                                                <Box className="bar" sx={{ height: '140px' }}></Box>
                                                <span>Jan</span>
                                            </Box>

                                            <Box className="bar-item">
                                                <Box className="bar" sx={{ height: '200px' }} ></Box>
                                                <span>Feb</span>
                                            </Box>

                                            <Box className="bar-item">
                                                <Box className="bar" sx={{ height: '160px' }} ></Box>
                                                <span>Mar</span>
                                            </Box>

                                            <Box className="bar-item">
                                                <Box className="bar" sx={{ height: '150px' }} ></Box>
                                                <span>Apr</span>
                                            </Box>

                                            <Box className="bar-item">
                                                <Box className="bar" sx={{ height: '190px' }} ></Box>
                                                <span>May</span>
                                            </Box>

                                            <Box className="bar-item">
                                                <Box className="bar" sx={{ height: '120px' }} ></Box>
                                                <span>Jun</span>
                                            </Box>

                                            <Box className="bar-item">
                                                <Box className="bar" sx={{ height: '170px' }} ></Box>
                                                <span>Jul</span>
                                            </Box>

                                            <Box className="bar-item">
                                                <Box className="bar" sx={{ height: '210px' }} ></Box>
                                                <span>Aug</span>
                                            </Box>

                                            <Box className="bar-item">
                                                <Box className="bar" sx={{ height: '165px' }} ></Box>
                                                <span>Sep</span>
                                            </Box>

                                            <Box className="bar-item">
                                                <Box className="bar" sx={{ height: '150px' }} ></Box>
                                                <span>Oct</span>
                                            </Box>

                                            <Box className="bar-item">
                                                <Box className="bar" sx={{ height: '185px' }} ></Box>
                                                <span>Nov</span>
                                            </Box>

                                            <Box className="bar-item">
                                                <Box className="bar" sx={{ height: '130px' }} ></Box>
                                                <span>Dec</span>
                                            </Box>
                                        </Box>
                                    </Box>
                                </Box>
                            </Box>
                        </Box>

                        {/* New Signup Table  */}
                        <Box className="table">
                            <Typography variant="h3">New Signup</Typography>
                            <table>
                                <tr>
                                    <th>Name</th>
                                    <th>Email</th>
                                </tr>
                                <tr>
                                    <td>Emily Cooper</td>
                                    <td>emilycooper92@gmail.com</td>
                                </tr>
                                <tr>
                                    <td>Dianne Russell</td>
                                    <td>diannerussell@gmail.com</td>
                                </tr>
                                <tr>
                                    <td>Eleanor Pena</td>
                                    <td>eleanorpena@gmail.com</td>
                                </tr>
                                <tr>
                                    <td>Darrell Steward</td>
                                    <td>darrellsteward@gmail.com</td>
                                </tr>
                                <tr>
                                    <td>Jerome Bell</td>
                                    <td>jeromeb@gmail.com</td>
                                </tr>
                            </table>
                        </Box>
                    </Grid>
                </Grid>
            </Box>


        </>
    );
}

export default Dashboard;












