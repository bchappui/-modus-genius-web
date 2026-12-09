import React from 'react'
import { FiX } from 'react-icons/fi'
import './ModalTopClose.css'

// Round close button centered above a modal panel, like the card overlays'
// (CardHome's pm-topbar). Wrap the panel with it; clicks inside don't reach
// the overlay. The panel is shortened so button + panel keep the same height.
const ModalTopClose = ({ onClose, children }) => (
    <div className="mtc-wrap" onClick={e => e.stopPropagation()}>
        <button type="button" className="mtc-btn" onClick={onClose} aria-label="Close">
            <FiX size={30} color="rgb(137,162,189)" />
        </button>
        {children}
    </div>
);

export default ModalTopClose;
