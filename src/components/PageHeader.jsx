import React from 'react'
import { NavLink } from 'react-router-dom'

export default function PageHeader({
    title,
    button_label,
    button_label1,
    button_label2,
    button_label3,
    button_label4,
    button_label5,
    button_label6,
    onButtonClick,
    href,
    button_disabled,
    download,
    link_to,
    link_to1,
    link_to2,
    link_to3,
    link_to5,
    className,
    className1,
    className2,
    className3,
    className5,
    buttonAttributes = {},
    buttonAttributes1 = {},
    buttonAttributes2 = {},
    buttonAttributes3 = {},
    buttonAttributes5 = {},
    onImportClick,
    importButtonClass = "btn btn-primary ms-2",

}) {
    return (
        <>
            <div className="header">
                <div className="header-body">
                    <div className="row align-items-end">
                        <div className="col">
                            <h2 className="header-title">
                                {title}
                            </h2>
                        </div>
                        <div className="col-auto">
                            {
                                button_label !== undefined && button_label !== '' ?
                                    (
                                        href ?
                                            (
                                                <a href={href} className={className} download={download}>
                                                    {button_label}
                                                </a>
                                            )
                                            :
                                            (
                                                <NavLink to={link_to} className={className} {...buttonAttributes}>
                                                    {button_label}
                                                </NavLink>
                                            )
                                    )
                                    : ""
                            }


                            {
                                button_label1 !== undefined && button_label1 !== '' ?
                                    (
                                        <NavLink to={link_to1} className={className1}  {...buttonAttributes1}>
                                            {button_label1}
                                        </NavLink>
                                    )
                                    : ""
                            }

                            {
                                button_label2 !== undefined && button_label2 !== '' ?
                                    (
                                        <NavLink to={link_to2} className={className2}  {...buttonAttributes2}>
                                            {button_label2}
                                        </NavLink>
                                    )
                                    : ""
                            }

                            {
                                button_label3 !== undefined && button_label3 !== '' ?
                                    (
                                        <NavLink to={link_to3} className={className3}  {...buttonAttributes3}>
                                            {button_label3}
                                        </NavLink>
                                    )
                                    : ""
                            }

                            {button_label4 && (
                                <button onClick={onButtonClick} className="btn btn-primary" disabled={button_disabled}>
                                    {button_label4}
                                </button>
                            )}


                            {
                                button_label5 !== undefined && button_label5 !== '' ?
                                    (
                                        <NavLink to={link_to5} className={className5}  {...buttonAttributes5}>
                                            {button_label5}
                                        </NavLink>
                                    )
                                    : ""
                            }

                            {button_label6 && (
                                <button
                                    onClick={onImportClick}
                                    className={importButtonClass}
                                >
                                    {button_label6}
                                </button>
                            )}

                        </div>
                    </div>
                </div>
            </div>

        </>
    )
}
