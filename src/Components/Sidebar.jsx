
    import Grid from '@mui/material/Grid';
    import Box from '@mui/material/Box';
    import DashboardIcon from '@mui/icons-material/Dashboard';
    import AutoAwesomeMotionIcon from '@mui/icons-material/AutoAwesomeMotion';
    import PixIcon from '@mui/icons-material/Pix';
    import HelpIcon from '@mui/icons-material/Help';
    import PolicyIcon from '@mui/icons-material/Policy';
    import AssignmentIndIcon from '@mui/icons-material/AssignmentInd';
    import SettingsApplicationsIcon from '@mui/icons-material/SettingsApplications';
    import React, { useState } from "react";

    const Sidebar = () => {
        const [openSidebar, setOpenSidebar] = useState(false);
        return (
            <>
                <Box sx={{ flexGrow: 1 }}>
                    <Grid container spacing={2}>
                        <Grid size={3}>
                            <Box className={`sidebar ${openSidebar ? "open" : ""}`}>

                                {/* CLOSE BUTTON - always inside sidebar */}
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

                            {/* overlay */}
                            {openSidebar && (
                                <div className="overlay" onClick={() => setOpenSidebar(false)}></div>
                            )}
                            <Box class="header">
                                <button className="hamburger" onClick={() => setOpenSidebar(true)}>
                                    ☰
                                </button>
                            </Box>
                        </Grid>
                    </Grid>
                </Box>
            </>
        );
    }

export default Sidebar;










