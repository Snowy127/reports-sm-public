/**
 * Custom logger for the application, using Winston and Colorette for color formatting.
 * 
 * The logger provides colored output for different log levels:
 * - Info: Blue
 * - Warning: Yellow
 * - Error: Red
 * 
 * It prefixes logs with the application name "[App]" and uses a timestamp in the format "DD/MM/YYYY, HH:mm:ss a".
 * The "[Report]" tag is used to indicate the source of the log.
 * 
 * @module logger
 */
import { blue, green, magenta, red, underline, yellow } from 'colorette'
import { createLogger, format, transports } from 'winston'

const { combine, timestamp, printf } = format

/**
 * Formats the log output depending on the log level (info, error, etc.).
 * 
 * @param {Object} logData - The log information.
 * @param {string} logData.level - The level of the log (e.g., 'info', 'error').
 * @param {string} logData.message - The log message.
 * @param {string} logData.timestamp - The timestamp when the log was created.
 * @returns {string} The formatted log string with colors.
 */
const logFormat = printf(({ level, message, timestamp }) => {
  const msgString = String(message)
  if (level === 'error') {
    return `${green('[App]')} ${timestamp} - ${red(
      level.toUpperCase(),
    )} ${magenta('[Report]')} ${underline(red(msgString))}`
  }
  return `${green('[App]')} ${timestamp} - ${
    level === 'info' ? blue(level.toUpperCase()) : yellow(level.toUpperCase())
  } ${magenta('[Report]')} ${underline(blue(msgString))}`
})

/**
 * Logger instance configured with custom formats and transports.
 * 
 * The logger uses a console transport and timestamps for logs. It colors the logs
 * based on the log level using colorette for terminal output.
 * 
 * @type {winston.Logger}
 */
const logger = createLogger({
  level: 'info',
  format: combine(
    timestamp({
      format: 'DD/MM/YYYY, HH:mm:ss a',
    }),
    logFormat,
  ),
  transports: [new transports.Console()],
})

export default logger
