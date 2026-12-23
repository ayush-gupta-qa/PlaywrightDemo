//import {test, expect} from '@playwright/test';
import {test} from '../Fixtures/customFixtures';
import {Leave} from '../Pages/Leavepage';
import LoginData from '../Test-Data1/login.json';
import { HRMloginpage } from '../Pages/HRMloginpage';
import { Leavepage1 } from '../Pages/Leavepage1';
test.describe.serial('Leave tab work', () => {
test('verify assign leave test',async({ leavePage1 })=>{
   test.setTimeout(80000)
   await leavePage1.clickOnLeftTab();
   await leavePage1.clickOnAssignTab();
   await leavePage1.selectEmpoyee();
   await leavePage1.selectLeaveType11();
   await leavePage1.clickONFormdate();
   await leavePage1.ClickAndSelectToDate();
   await leavePage1.clickOnAssignButton();
});
test('verify my leave',async({leavePage1})=>{
  test.setTimeout(80000)
  await leavePage1.clickOnMyLeave();
  await leavePage1.clickONFormdate();
  await leavePage1.ClickAndSelectToDate();
  await leavePage1.selectshowleave();
  await leavePage1.selectLeaveType();
  await leavePage1.selectsearchButton();
});
});