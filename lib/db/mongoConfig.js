export function getValidMongoUri() {
  const raw = process.env.MONGODB_URI;
  if (!raw || typeof raw !== "string") {
    return null;
  }
  let uri = raw.split("#")[0].trim();
  if (
    (uri.startsWith('"') && uri.endsWith('"')) ||
    (uri.startsWith("'") && uri.endsWith("'"))
  ) {
    uri = uri.slice(1, -1).trim();
  }
  if (!uri) {
    return null;
  }
  // In Cloud Run / sandbox environments without a local MongoDB service, ignore localhost:27017
  if (
    uri.includes("localhost:27017") ||
    uri.includes("127.0.0.1:27017") ||
    uri.includes("0.0.0.0:27017")
  ) {
    return null;
  }
  if (!uri.startsWith("mongodb://") && !uri.startsWith("mongodb+srv://")) {
    return null;
  }
  return uri;
}
