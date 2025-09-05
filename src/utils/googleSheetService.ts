// Define a generic form data interface that allows string indexing
export interface BaseFormData {
  [key: string]: string;
}

export const submitFormData = async (
  data: BaseFormData,
  sheetName: string
): Promise<void> => {
  try {
    // Initialize Google Sheets API
    // Note: This is a placeholder for the actual Google Sheets API implementation
    console.log(`Submitting form data to sheet "${sheetName}":`, data);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // In a real implementation, you would:
    // 1. Authenticate with Google Sheets API
    // 2. Format the data for the spreadsheet
    // 3. Append the data to the appropriate sheet based on sheetName parameter

    return Promise.resolve();
  } catch (error) {
    console.error("Error submitting form data:", error);
    return Promise.reject(error);
  }
};
