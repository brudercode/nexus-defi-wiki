class SyncAgent {
  saveToDb(data) {
    // In the future, this will save data to CouchDB
    console.log('Saving to DB:', data);
    return true;
  }
}

module.exports = SyncAgent;
