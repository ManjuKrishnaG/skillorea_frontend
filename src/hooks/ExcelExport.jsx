import React from "react";
import { saveAs } from "file-saver";
import * as XLSX from "xlsx-js-style";

const ExcelExport = ({ data, fileName = "exported_data" }) => {
  const exportToExcel = () => {
    // Convert JSON to sheet
    const worksheet = XLSX.utils.json_to_sheet(data, { skipHeader: false });

    // ✅ Get current range
    const range = XLSX.utils.decode_range(worksheet["!ref"]);

    // ✅ Style header
    for (let C = range.s.c; C <= range.e.c; ++C) {
      const cellAddress = XLSX.utils.encode_cell({ r: range.s.r, c: C });
      const cell = worksheet[cellAddress];
      if (cell) {
        cell.s = {
          fill: { fgColor: { rgb: "4472C4" } },
          font: { bold: true, color: { rgb: "FFFFFF" } },
          alignment: { horizontal: "center", vertical: "center" },
        };
      }
    }

    // ✅ Total Count logic
    const totalCount = data.length; // count all rows (excluding header)
    const spacingRows = 4;
    const totalRowIndex = range.e.r + spacingRows + 2; // +2 to skip header spacing

    // ✅ Get last column for placement
    const lastColIndex = range.e.c;
    const labelCol = lastColIndex - 1; // second last column
    const valueCol = lastColIndex; // last column

    const labelCell = XLSX.utils.encode_cell({ r: totalRowIndex - 1, c: labelCol });
    const valueCell = XLSX.utils.encode_cell({ r: totalRowIndex - 1, c: valueCol });

    worksheet[labelCell] = { v: "Total Count" };
    worksheet[valueCell] = { v: totalCount };

    // ✅ Style total row
    worksheet[labelCell].s = {
      fill: { fgColor: { rgb: "FFE699" } },
      font: { bold: true, color: { rgb: "000000" } },
      alignment: { horizontal: "right" },
    };

    worksheet[valueCell].s = {
      fill: { fgColor: { rgb: "FFE699" } },
      font: { bold: true, color: { rgb: "000000" } },
      alignment: { horizontal: "center" },
    };

    // ✅ Expand range manually so Excel displays new cells
    worksheet["!ref"] = XLSX.utils.encode_range({
      s: { r: range.s.r, c: range.s.c },
      e: { r: totalRowIndex - 1, c: range.e.c },
    });

    // ✅ Auto width for columns
    const colWidths = Object.keys(data[0] || {}).map((key) => ({
      wch: key.length + 10,
    }));
    worksheet["!cols"] = colWidths;

    // ✅ Create and download file
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");
    const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
    const blob = new Blob([excelBuffer], { type: "application/octet-stream" });
    saveAs(blob, `${fileName}.xlsx`);
  };

  return (
    <button className="btn btn-custom" onClick={exportToExcel}>
      Export to Excel
    </button>
  );
};

export default ExcelExport;
