import { NavLink, useLocation } from 'react-router-dom'
import { hasModulePermission } from '../utils/UserAccess'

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

    return (
        <>
            <div className="header">
                <div className="header-body">
                    <div className="row align-items-end justify-content-between">
                        <div className="col d-flex align-items-center">
                            <h2 className="header-title me-3 mb-0">{title}</h2>
                            {viewToggleButton && <div>{viewToggleButton}</div>}
                        </div>
                        <div className="col-auto">
                            {extraButtons}
                            {
                                showButton && (
                                    <>
                                        {button_label !== undefined && button_label !== '' ?
                                            href ?
                                                (
                                                    <a href={href} className={className} download={download}>
                                                        {button_label}
                                                    </a>
                                                )
                                                :
                                                (
                                                    (button_label === 'Create' || button_label === 'Import Data') ?
                                                        hasModulePermission(user, module, 'write') &&
                                                        <NavLink to={link_to} className={className} {...buttonAttributes}>
                                                            {button_label}
                                                        </NavLink>
                                                        :
                                                        <NavLink to={link_to} className={className} {...buttonAttributes}>
                                                            {button_label}
                                                        </NavLink>
                                                )
                                            : ""
                                        }
                                        {button_label1 !== undefined && button_label1 !== '' ?
                                            (
                                                (button_label1 === 'Create' || button_label1 === 'Import Data') ?
                                                    hasModulePermission(user, module, 'import') &&
                                                    <NavLink to={link_to1} className={className1}  {...buttonAttributes1}>
                                                        {button_label1}
                                                    </NavLink>
                                                    :
                                                    <NavLink to={link_to1} className={className1}  {...buttonAttributes1}>
                                                        {button_label1}
                                                    </NavLink>
                                            )
                                            : ""
                                        }
                                        {button_label5 !== undefined && button_label5 !== '' ?
                                            (
                                                <NavLink to={link_to5} className={className5}  {...buttonAttributes5}>
                                                    {button_label5}
                                                </NavLink>
                                            )
                                            : ""
                                        }
                                        {button_label2 !== undefined && button_label2 !== '' ?
                                            (
                                                <NavLink to={link_to2} className={className2}  {...buttonAttributes2}>
                                                    {button_label2}
                                                </NavLink>
                                            )
                                            : ""
                                        }
                                        {button_label3 !== undefined && button_label3 !== '' ?
                                            (
                                                <NavLink to={link_to3} className={className3}  {...buttonAttributes3}>
                                                    {button_label3}
                                                </NavLink>
                                            )
                                            : ""
                                        }
                                        {
                                            button_label4 !== undefined && button_label4 !== ''  ?
                                                (button_label4 === 'Export' && user.is_super_admin ?
                                                (
                                                <button type="button" className={className4} {...buttonAttributes4}>
                                                    {button_label4}
                                                </button>
                                                ) :
                                                ( button_label4 !== 'Export' ?
                                                   ( 
                                                    <button type="button" className={className4} {...buttonAttributes4}>
                                                        {button_label4}
                                                    </button>
                                                    ) : ""
                                                )
                                            ) 
                                            : ""
                                        }
                                    </>
                                )
                            }
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
