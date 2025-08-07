import { useEffect, useRef } from 'react';
import $ from 'jquery';
import moment from 'moment';
import 'daterangepicker/daterangepicker.css';
import 'daterangepicker';

const DateRangePickerComponent = () => {
  const containerRef = useRef(null);
  const spanRef = useRef(null);

  useEffect(() => {
    const $container = $(containerRef.current);
    const $span = $(spanRef.current);

    const start = moment().subtract(29, 'days');
    const end = moment();

    function updateDisplay(start, end) {
      $span.html(start.format('MMMM D, YYYY') + ' - ' + end.format('MMMM D, YYYY'));
    }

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
        updateDisplay(start, end);
        console.log('Selected range:', start.format('YYYY-MM-DD'), end.format('YYYY-MM-DD'));
      }
    );

    // Initial display
    updateDisplay(start, end);

    // Cleanup on unmount
    return () => {
      $container.data('daterangepicker')?.remove();
    };
  }, []);

  return (
    <div className="container mt-5">
      <div
        id="reportrange"
        ref={containerRef}
        style={{
          background: '#fff',
          cursor: 'pointer',
          padding: '5px 10px',
          border: '1px solid #ccc',
          width: '100%',
        }}
      >
        <i className="fa fa-calendar" /> &nbsp;
        <span ref={spanRef}></span> <i className="fa fa-caret-down" />
      </div>
    </div>
  );
};

export default DateRangePickerComponent;
