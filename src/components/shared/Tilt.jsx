import React, { useRef } from 'react'
import './Tilt.css'

// Renders `as` (a div by default) with a light 3D tilt and a glossy shine that
// follow the mouse. On touch screens it tilts toward the finger while it rests
// on the card and goes flat on release or as soon as the finger moves (scroll,
// page swipe), so scrolling is never affected. Off with "reduce motion".
// `max` is the largest tilt in degrees. `paused()` returning true
// keeps it flat (e.g. while dragging). Put it around a card that gets captured
// as an image rather than on it, so the capture stays flat and shine-free.
const Tilt = ({ as: Tag = 'div', max = 4, paused, className = '', children, ...rest }) => {
    const ref = useRef(null);

    const set = (rx, ry, gx = 50, gy = 50, on = false) => {
        const el = ref.current;
        if (!el) return;
        el.style.setProperty('--tilt-rx', `${rx}deg`);
        el.style.setProperty('--tilt-ry', `${ry}deg`);
        el.style.setProperty('--tilt-gx', `${gx}%`);
        el.style.setProperty('--tilt-gy', `${gy}%`);
        if (on) el.dataset.tilting = 'true'; else delete el.dataset.tilting;
    };

    const tiltToward = (e) => {
        const rect = ref.current?.getBoundingClientRect();
        if (!rect) return;
        const x = (e.clientX - rect.left) / rect.width;   // 0..1
        const y = (e.clientY - rect.top) / rect.height;   // 0..1
        set((0.5 - y) * 2 * max, (x - 0.5) * 2 * max, x * 100, y * 100, true);
    };
    const flatten = () => set(0, 0);

    // Touch: where the finger landed, to tell a resting finger from a scroll.
    const touchStart = useRef(null);
    const TOUCH_SLOP_PX = 8;

    const onPointerDown = (e) => {
        if (e.pointerType === 'mouse') return;
        touchStart.current = { x: e.clientX, y: e.clientY };
        if (!paused?.()) tiltToward(e);
    };
    const onPointerMove = (e) => {
        if (e.pointerType !== 'mouse') {
            const start = touchStart.current;
            if (start && Math.hypot(e.clientX - start.x, e.clientY - start.y) > TOUCH_SLOP_PX) {
                touchStart.current = null;
                flatten();
            }
            return;
        }
        if (paused?.()) { flatten(); return; }
        tiltToward(e);
    };
    const onPointerEnd = (e) => {
        if (e.pointerType === 'mouse' && e.type !== 'pointerleave') return;
        touchStart.current = null;
        flatten();
    };

    return (
        <Tag {...rest} className={`tilt ${className}`} ref={ref}
            onPointerDown={onPointerDown} onPointerMove={onPointerMove}
            onPointerUp={onPointerEnd} onPointerCancel={onPointerEnd} onPointerLeave={onPointerEnd}>
            {children}
            <span className="tilt-shine" aria-hidden="true" />
        </Tag>
    );
};

export default Tilt;
