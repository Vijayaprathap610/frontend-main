import React from 'react'
import { FaUserCircle } from 'react-icons/fa'

function ProfileAvatar({ name }) {
    return (
        <span className="d-inline-flex align-items-center gap-2">
            <FaUserCircle size={20} className="nav-icon" />
            <span className="small">{name}</span>
        </span>

    )
}

export default ProfileAvatar