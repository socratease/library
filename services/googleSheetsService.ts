
export const fetchISBNsFromSheet = async (input: string): Promise<string[]> => {
  try {
    let spreadsheetId = input.trim();

    // Regular expression to extract the ID from a Google Sheets URL
    // Examples:
    // https://docs.google.com/spreadsheets/d/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms/edit?usp=sharing
    // https://docs.google.com/spreadsheets/d/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms/
    const urlPattern = /\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/;
    const match = spreadsheetId.match(urlPattern);
    
    if (match && match[1]) {
      spreadsheetId = match[1];
    }

    // This endpoint works for sheets that are "Anyone with the link can view"
    const url = `https://docs.google.com/spreadsheets/d/${spreadsheetId}/gviz/tq?tqx=out:json`;
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error("The Great Archive could not reach the scroll. Please verify the link is public.");
    }

    const text = await response.text();
    
    // The response is wrapped in a function call: google.visualization.Query.setResponse({...});
    const jsonStart = text.indexOf('{');
    const jsonEnd = text.lastIndexOf('}');
    
    if (jsonStart === -1 || jsonEnd === -1) {
      throw new Error("The scroll format is unrecognizable. Ensure the sheet is public (Anyone with the link can view).");
    }

    const jsonStr = text.substring(jsonStart, jsonEnd + 1);
    const data = JSON.parse(jsonStr);

    const isbns: string[] = [];
    if (data.table && data.table.rows) {
      data.table.rows.forEach((row: any) => {
        // Look at the first column (index 0)
        if (row.c && row.c[0] && row.c[0].v !== null && row.c[0].v !== undefined) {
          const value = String(row.c[0].v).trim();
          // Basic ISBN cleaning: remove dashes or spaces
          const cleanValue = value.replace(/[-\s]/g, '');
          // Basic validation: 10 or 13 digits mostly
          if (cleanValue.length >= 10 && /^\d+X?$/i.test(cleanValue)) {
            isbns.push(cleanValue);
          }
        }
      });
    }
    return isbns;
  } catch (error: any) {
    console.error("Error fetching from Google Sheets:", error);
    throw new Error(error.message || "Could not read the external scroll. Ensure the sheet is public.");
  }
};
