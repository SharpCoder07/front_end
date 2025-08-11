import { useEffect, useRef } from 'react';
import $ from 'jquery';
import moment from 'moment';
import 'daterangepicker/daterangepicker.css';
import 'daterangepicker';

const DateRange = () => {
    const containerRef = useRef(null);
    const spanRef = useRef(null);

    useEffect(() => {
        const $container = $(containerRef.current);
        const $span = $(spanRef.current);
        $span.html('Start Date To End Date').addClass('text-muted');

        const start = moment().subtract(29, 'days');
        const end = moment();

        $container.daterangepicker(
            {
                startDate: start,
                endDate: end,
                ranges: {
                    Today: [moment(), moment()],
                    Yesterday: [moment().subtract(1, 'days'), moment().subtract(1, 'days')],
                    'Last 7 Days': [moment().subtract(6, 'days'), moment()],
                    'Last 30 Days': [moment().subtract(29, 'days'), moment()],
                    'This Month': [moment().startOf('month'), moment().endOf('month')],
                    'Last Month': [
                        moment().subtract(1, 'month').startOf('month'),
                        moment().subtract(1, 'month').endOf('month'),
                    ],
                },
                showDropdowns: true,
                opens: 'right',
            },
            function (start, end) {
                $span.html(start.format('DD-MM-YYYY') + ' To ' + end.format('DD-MM-YYYY'))
                    .removeClass('text-muted');
                console.log('Selected range:', start.format('YYYY-MM-DD'), end.format('YYYY-MM-DD'));
            }
        );

        // Cleanup on unmount
        return () => {
            $container.data('daterangepicker')?.remove();
        };
    }, []);

    return (
        <div
            id="reportrange"
            ref={containerRef}
            className="bg-white p-2 d-flex align-items-center justify-content-between w-100"
            style={{ cursor: 'pointer' }}
        >
            <div>
                <i className="fa fa-calendar" /> &nbsp;
                <span ref={spanRef}></span>
            </div>
            <i className="fa fa-caret-down" />
        </div>
    );
};

export default DateRange;