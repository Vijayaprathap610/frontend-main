import React from "react";
import { FaUserCircle } from "react-icons/fa";

function ProfileAvatar({ name }) {
    return (
        <span className="d-inline-flex align-items-center gap-2">
            <FaUserCircle size={22} color="var(--primary)" className="nav-icon" />
            <span className="small fw-semibold text-dark">{name || "Guest"}</span>
        </span>
    );
}

export default ProfileAvatar;
