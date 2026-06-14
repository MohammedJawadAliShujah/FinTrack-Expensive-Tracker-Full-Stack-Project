import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';
import { formatCurrency, formatDate, getCategoryInfo } from './helpers';

/**
 * Export transactions to PDF
 * @param {Array} transactions - Array of transaction objects
 * @param {string} title - PDF title
 */
export const exportToPDF = (transactions, title = 'Transaction Report') => {
  const doc = new jsPDF();

  // Title
  doc.setFontSize(20);
  doc.setTextColor(99, 102, 241); // Primary color
  doc.text(title, 14, 22);

  // Subtitle with date
  doc.setFontSize(10);
  doc.setTextColor(100);
  doc.text(`Generated on ${formatDate(new Date())}`, 14, 30);
  doc.text(`Total Transactions: ${transactions.length}`, 14, 36);

  // Calculate totals
  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
  const totalExpense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  doc.setFontSize(11);
  doc.setTextColor(34, 197, 94);
  doc.text(`Total Income: ${formatCurrency(totalIncome)}`, 14, 44);
  doc.setTextColor(239, 68, 68);
  doc.text(`Total Expenses: ${formatCurrency(totalExpense)}`, 14, 50);
  doc.setTextColor(99, 102, 241);
  doc.text(`Balance: ${formatCurrency(totalIncome - totalExpense)}`, 14, 56);

  // Table
  const tableData = transactions.map((t) => [
    formatDate(t.date),
    t.type.charAt(0).toUpperCase() + t.type.slice(1),
    getCategoryInfo(t.category).label,
    t.description,
    formatCurrency(t.amount),
  ]);

  autoTable(doc, {
    startY: 64,
    head: [['Date', 'Type', 'Category', 'Description', 'Amount']],
    body: tableData,
    theme: 'striped',
    headStyles: {
      fillColor: [99, 102, 241],
      textColor: [255, 255, 255],
      fontStyle: 'bold',
    },
    alternateRowStyles: {
      fillColor: [245, 247, 250],
    },
    styles: {
      fontSize: 9,
      cellPadding: 4,
    },
  });

  doc.save(`expense-tracker-${new Date().toISOString().split('T')[0]}.pdf`);
};

/**
 * Export transactions to Excel
 * @param {Array} transactions - Array of transaction objects
 * @param {string} filename - Output filename
 */
export const exportToExcel = (
  transactions,
  filename = 'expense-tracker'
) => {
  const data = transactions.map((t) => ({
    Date: formatDate(t.date),
    Type: t.type.charAt(0).toUpperCase() + t.type.slice(1),
    Category: getCategoryInfo(t.category).label,
    Description: t.description,
    Amount: t.amount,
  }));

  // Add summary row
  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
  const totalExpense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  data.push({});
  data.push({
    Date: 'SUMMARY',
    Type: '',
    Category: '',
    Description: 'Total Income',
    Amount: totalIncome,
  });
  data.push({
    Date: '',
    Type: '',
    Category: '',
    Description: 'Total Expenses',
    Amount: totalExpense,
  });
  data.push({
    Date: '',
    Type: '',
    Category: '',
    Description: 'Balance',
    Amount: totalIncome - totalExpense,
  });

  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Transactions');

  // Column widths
  worksheet['!cols'] = [
    { wch: 14 },
    { wch: 10 },
    { wch: 15 },
    { wch: 30 },
    { wch: 12 },
  ];

  XLSX.writeFile(
    workbook,
    `${filename}-${new Date().toISOString().split('T')[0]}.xlsx`
  );
};
