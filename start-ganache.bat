@REM ganache --accounts 10 --defaultBalanceEther 100000000 --gasLimit 999999999 --gasPrice 0 --database.dbPath "./ganache-data"
@REM @echo off
@REM ganache --defaultBalanceEther 100000 --gasLimit 9999999999 --gasPrice 0 --db ./ganache-data
@echo off
ganache --defaultBalanceEther 100000 --gasLimit 9999999999 --gasPrice 0 --db ./ganache-data --mnemonic "scout apple october mention saddle raise pudding spoon under frequent image ask" --chain.hardfork berlin