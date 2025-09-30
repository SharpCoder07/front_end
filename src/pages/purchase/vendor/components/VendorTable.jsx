import { Link, useNavigate } from "react-router-dom";
import { TimeStampToDateTimeFormat } from "../../../../utils/DateFormat";

const VendorTable = ({data, columns, onSort, onDelete }) => {

    const navigate = useNavigate();

    const handleSort = (accessor) => {
        if(onSort){
            onSort(accessor);
        }
    }
    return (
        <table className="table table-hover table-sm table-nowrap card-table">
            <thead>
                <tr>
                {
                    columns.map((col) => (
                        <th key={col.accessor} onClick={() => handleSort(col.accessor)} style={{ cursor: col.sortable ? "pointer" : "default" }}>
                            {col.Header} {col.sortable && <span>⇅</span>}
                        </th>
                    ))
                }
                </tr>
            </thead>
            <tbody>
                {
                data.map((row) => {
                    return (
                        <tr key={row.id}>
                            {
                                columns.map((col) =>
                                    col.accessor === 'action' ? (
                                        <td key={col.accessor}>
                                            {
                                                col.actions.map((action, index) => {
                                                    if(action.path && action.type === 'edit'){
                                                        return <button key={index} className="btn btn-sm btn-primary me-2" onClick={() => navigate(`${action.basePath}/${row.id}/${action.path}`)}>{action.type.charAt(0).toUpperCase() + action.type.slice(1)}</button>;
                                                    }else if(action.type === 'delete'){
                                                        return <button key={index} className="btn btn-sm btn-danger me-2" onClick={() => onDelete(row.id)}>{action.type.charAt(0).toUpperCase() + action.type.slice(1)}</button>;
                                                    }
                                                    else{
                                                        return null;
                                                    }

                                                })
                                            }
                                        </td>
                                    ) : (
                                        col.anchor && col.anchor.type === 'link' ? (
                                            <td key={col.accessor}>
                                                <Link to={`${col?.anchor?.basePath}/${row.id}`}>{row[col?.accessor]}</Link>
                                            </td>
                                        ) : (
                                            <td key={col.accessor}>
                                                {col.isDate ? TimeStampToDateTimeFormat(row[col.accessor]) : row[col.accessor] ?? 'NA' }
                                            </td>
                                        )
                                    )
                                )
                            }
                        </tr>
                    );
                }
            )}
            </tbody>
        </table>
    );
}
export default VendorTable;