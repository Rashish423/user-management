  import { User } from '@/types';
  import * as XLSX from 'xlsx';
  import jsPDF from 'jspdf';
  import autoTable from 'jspdf-autotable';

  /**
   * Export users data as CSV
   */
  export function exportAsCSV(users: User[], filename: string = 'users.csv') {
    const headers = ['ID', 'Username', 'Full Name', 'Role', 'Status', 'Created At', 'Updated At'];

    const data = users.map(user => [
      user.id,
      user.username,
      user.fullName,
      user.role.charAt(0).toUpperCase() + user.role.slice(1),
      user.isActive ? 'Active' : 'Inactive',
      user.createdAt ? new Date(user.createdAt).toLocaleDateString() : '',
      user.updatedAt ? new Date(user.updatedAt).toLocaleDateString() : '',
    ]);

    const csvContent = [
      headers.join(','),
      ...data.map(row => row.map(cell => `"${cell}"`).join(',')),
    ].join('\n');

    downloadFile(csvContent, filename, 'text/csv');
  }

  /**
   * Export users data as Excel
   */
  export function exportAsExcel(users: User[], filename: string = 'users.xlsx') {
    const worksheetData = [
      ['ID', 'Username', 'Full Name', 'Role', 'Status', 'Created At', 'Updated At'],
      ...users.map(user => [
        user.id,
        user.username,
        user.fullName,
        user.role.charAt(0).toUpperCase() + user.role.slice(1),
        user.isActive ? 'Active' : 'Inactive',
        user.createdAt ? new Date(user.createdAt).toLocaleDateString() : '',
        user.updatedAt ? new Date(user.updatedAt).toLocaleDateString() : '',
      ]),
    ];

    const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);
    const workbook = XLSX.utils.book_new();

    // Set column widths
    worksheet['!cols'] = [
      { wch: 8 },  // ID
      { wch: 15 }, // Username
      { wch: 20 }, // Full Name
      { wch: 15 }, // Role
      { wch: 12 }, // Status
      { wch: 15 }, // Created At
      { wch: 15 }, // Updated At
    ];

    XLSX.utils.book_append_sheet(workbook, worksheet, 'Users');
    XLSX.writeFile(workbook, filename);
  }

  /**
   * Export users data as PDF
   */
  export function exportAsPDF(users: User[], filename: string = 'users.pdf') {
    const doc = new jsPDF();

    // Add title
    doc.setFontSize(16);
    doc.text('Users Report', 14, 15);

    // Add generation date
    doc.setFontSize(10);
    doc.text(`Generated: ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}`, 14, 25);

    // Add table
    const tableData = users.map(user => [
      user.id.toString(),
      user.username,
      user.fullName,
      user.role.charAt(0).toUpperCase() + user.role.slice(1),
      user.isActive ? 'Active' : 'Inactive',
      user.createdAt ? new Date(user.createdAt).toLocaleDateString() : '',
    ]);

    autoTable(doc, {
      head: [['ID', 'Username', 'Full Name', 'Role', 'Status', 'Created At']],
      body: tableData,
      startY: 35,
      margin: { top: 10, right: 10, bottom: 10, left: 10 },
      styles: {
        fontSize: 9,
        cellPadding: 3,
      },
      headStyles: {
        fillColor: [109, 40, 217],
        textColor: [255, 255, 255],
        fontStyle: 'bold',
      },
      alternateRowStyles: {
        fillColor: [245, 243, 255],
      },
    });

    doc.save(filename);
  }

  /**
   * Download file helper
   */
  function downloadFile(content: string, filename: string, mimeType: string) {
    const blob = new Blob([content], { type: mimeType });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  }
