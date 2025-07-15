import { NavLink, useLocation } from 'react-router-dom';
import { hasModulePermission } from '../utils/UserAccess';
 
export default function PageHeader({
    title,
    user,
    module,
    href,
    download,
    button_label,
    button_label1,
    button_label2,
    button_label3,
    button_label4,
    button_label5,
    link_to,
    link_to1,
    link_to2,
    link_to3,
    link_to4,
    link_to5,
    className,
    className1,
    className2,
    className3,
    className4,
    className5,
    buttonAttributes = {},
    buttonAttributes1 = {},
    buttonAttributes2 = {},
    buttonAttributes3 = {},
    buttonAttributes4 = {},
    buttonAttributes5 = {},
    extraButtons,
    viewToggleButton
}) {
    const location = useLocation();
    const showButton = location.pathname !== '/verified-data';
 
    // Config array for all buttons
    const headerBtns = [
        {
            label: button_label,
            to: link_to,
            className: className,
            attributes: buttonAttributes,
            show: () =>
                button_label && (
                    button_label === 'Create' || button_label === 'Import Data'
                        ? hasModulePermission(user, module, 'write')
                        : true
                ),
            type: href ? 'anchor' : 'link',
            href,
            download
        },
        {
            label: button_label1,
            to: link_to1,
            className: className1,
            attributes: buttonAttributes1,
            show: () =>
                button_label1 && (
                    button_label1 === 'Create' || button_label1 === 'Import Data'
                        ? hasModulePermission(user, module, 'import')
                        : true
                ),
            type: 'link'
        },
        {
            label: button_label2,
            to: link_to2,
            className: className2,
            attributes: buttonAttributes2,
            show: () => button_label2 !== undefined && button_label2 !== '',
            type: 'link'
        },
        {
            label: button_label3,
            to: link_to3,
            className: className3,
            attributes: buttonAttributes3,
            show: () => button_label3 !== undefined && button_label3 !== '',
            type: 'link'
        },
        {
            label: button_label5,
            to: link_to5,
            className: className5,
            attributes: buttonAttributes5,
            show: () => button_label5 !== undefined && button_label5 !== '',
            type: 'link'
        },
        {
            label: button_label4,
            className: className4,
            attributes: buttonAttributes4,
            show: () =>
                button_label4 &&
                (button_label4 === 'Export'
                    ? user?.is_super_admin
                    : true),
            type: 'button'
        },
    ];
 
    // Render logic for header buttons
    const renderHeaderButtons = buttons =>
        buttons
            .filter(btn => btn.show?.())
            .map((btn, idx) => {
                if (btn.type === 'anchor') {
                    return (
                        <a
                            key={idx}
                            href={btn.href}
                            download={btn.download}
                            className={btn.className}
                            {...btn.attributes}
                        >
                            {btn.label}
                        </a>
                    );
                } else if (btn.type === 'link') {
                    return (
                        <NavLink
                            key={idx}
                            to={btn.to}
                            className={btn.className}
                            {...btn.attributes}
                        >
                            {btn.label}
                        </NavLink>
                    );
                } else {
                    return (
                        <button
                            key={idx}
                            type="button"
                            className={btn.className}
                            {...btn.attributes}
                        >
                            {btn.label}
                        </button>
                    );
                }
            });
 
    return (
        <div className="header">
            <div className="header-body">
                <div className="row align-items-end justify-content-between">
                    <div className="col d-flex align-items-center">
                        <h2 className="header-title me-3 mb-0">{title}</h2>
                        {viewToggleButton && <div>{viewToggleButton}</div>}
                    </div>
                    <div className="col-auto">
                        {extraButtons}
                        {showButton && renderHeaderButtons(headerBtns)}
                    </div>
                </div>
            </div>
        </div>
    );
}
 
 