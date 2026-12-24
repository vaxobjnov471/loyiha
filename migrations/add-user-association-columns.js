const sequelize = require("../config/database");

async function migrate() {
  try {
    await sequelize.authenticate();
    await sequelize.transaction(async (transaction) => {
      await sequelize.query(
        'ALTER TABLE "Users" ADD COLUMN IF NOT EXISTS "customerId" INTEGER;',
        { transaction }
      );
      await sequelize.query(
        'ALTER TABLE "Users" ADD COLUMN IF NOT EXISTS "carId" INTEGER;',
        { transaction }
      );
    });

    console.log("User association columns are ready.");
  } finally {
    await sequelize.close();
  }
}

migrate().catch((error) => {
  console.error("Unable to migrate user association columns:", error);
  process.exitCode = 1;
});
