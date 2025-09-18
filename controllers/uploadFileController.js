const logger = require("../config/loggerApi.js");
const multer = require("multer");
const path = require("path");
const readXlsxFile = require("read-excel-file/node");
const { generateUniqueFilename } = require("../constant.js");

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: "10000000" },
  fileFilter: (req, file, cb) => {
    const fileTypes = /pdf|PDF|text|docx|DOCX\/plain/;
    const mimType = fileTypes.test(file.mimetype);
    const extname = fileTypes.test(path.extname(file.originalname));
    // if (mimType && extname) {
      return cb(null, true);
    // // }
    // cb("give proper files format to upload");
    // logger.error(
    //   "Error -caseDocumentcontroller - upload:",
    //   "give proper files format to upload"
    // );
  },
});


const extractData = async (req, res) => {
  try {
    const reqId = generateUniqueFilename();

    const parseXlsxFile = async (buffer) => {
      const rows = await readXlsxFile(buffer);
      const headers = rows[0];
      rows.shift();

      return rows.map((row) => {
        const obj = {};
        headers.forEach((header, index) => {
          obj[header] = row[index];
        });
        obj.file_name = req.file.originalname;
        obj.file_id = reqId;
        return obj;
      });
    };

    const parseCsvFile = async (buffer) => {
      const csv = buffer.toString('utf-8');
      const [headerLine, ...lines] = csv.split('\n').map(line => line.trim()).filter(Boolean);
      const headers = headerLine.split(',');

      return lines.map(line => {
        const values = line.split(',');
        const obj = {};
        headers.forEach((header, index) => {
          obj[header] = values[index];
        });
        obj.file_name = req.file.originalname;
        obj.file_id = reqId;
        return obj;
      });
    };

    let payrollDetailsArr = [];
    const { mimetype, buffer } = req.file;

    if (mimetype === 'text/csv') {
      payrollDetailsArr = await parseCsvFile(buffer);
    } else {
      payrollDetailsArr = await parseXlsxFile(buffer);
    }

    console.log(payrollDetailsArr);
    return payrollDetailsArr;
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Could not upload the file: " + req.file.originalname,
    });
  }
};

module.exports = {
  upload,
  extractData
};