export const DateFormat = (date) => {
    console.log('date', date);
    if (!date) return 'N/A';
    const d = new Date(date);
    return `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
}