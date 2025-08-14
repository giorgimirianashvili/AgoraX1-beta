import { Injectable } from '@nestjs/common';
export class NullChecker {
  public IfAnyOfThemIsNull(...anyAmount: any[]) {
    return anyAmount.some(
      (anyAmount) => anyAmount === null || anyAmount === undefined,
    );
  }
}
