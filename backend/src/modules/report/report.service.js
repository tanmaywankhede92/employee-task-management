const XLSX = require('xlsx');
const { createObjectCsvStringifier } = require('csv-writer');
const taskRepository = require('../task/task.repository');
const reportRepository = require('./report.repository');

class ReportService {
  async getCompletedTasks() {
    return taskRepository.findCompletedTasks();
  }

  async getPendingTasks() {
    return taskRepository.findPendingTasks();
  }

  async getEmployeeWiseReport() {
    return reportRepository.getEmployeeWiseReport();
  }

  async exportCsv(type) {
    let data;
    if (type === 'completed') {
      data = await taskRepository.findCompletedTasks();
    } else if (type === 'pending') {
      data = await taskRepository.findPendingTasks();
    } else {
      data = await reportRepository.getEmployeeWiseReport();
    }

    if (!data || data.length === 0) return { csvString: '', filename: '' };

    const headers = Object.keys(data[0]).map((key) => ({
      id: key,
      title: key.replace(/_/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase())
    }));

    const csvStringifier = createObjectCsvStringifier({ header: headers });
    const headerRow = csvStringifier.getHeaderString();
    const bodyRows = csvStringifier.stringifyRecords(data);
    const csvString = headerRow + bodyRows;

    return { csvString, filename: `${type || 'employee'}-report.csv` };
  }

  async exportExcel(type) {
    let data;
    if (type === 'completed') {
      data = await taskRepository.findCompletedTasks();
    } else if (type === 'pending') {
      data = await taskRepository.findPendingTasks();
    } else {
      data = await reportRepository.getEmployeeWiseReport();
    }

    const ws = XLSX.utils.json_to_sheet(data || []);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Report');
    const buffer = XLSX.write(wb, { type: 'buffer', bookType: 'xlsx' });

    return { buffer, filename: `${type || 'employee'}-report.xlsx` };
  }
}

module.exports = new ReportService();
