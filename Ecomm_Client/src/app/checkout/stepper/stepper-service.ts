import { Injectable } from '@angular/core';
import { BehaviorSubject, firstValueFrom, Observable, of } from 'rxjs';

type ValidatorFn = (
  stepIndex: number
) => boolean | Observable<boolean> | Promise<boolean>;
@Injectable({
  providedIn: 'root',
})
export class StepperService {
  private _activeStep = new BehaviorSubject<number>(0);
  public activeStep$ = this._activeStep.asObservable();
  // Total number of steps
  private _totalSteps = 4;
  // Allow skipping steps when moving forward
  private _allowForwardSkip = false;
  // completed steps
  private _completed = new Set<number>();
  // Validators for each step
  private _validators = new Map<number, ValidatorFn>();

  /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  get activeStep(): number {
    return this._activeStep.value;
  }
  get totalSteps(): number {
    return this._totalSteps;
  }
  /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

  /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  /**
   * Sets the total number of steps in the stepper.
   * If the current active step is greater than or equal to the new total steps,
   * it will be set to the new total steps minus one.
   * @param n The total number of steps to set.
   */
  setTotalSteps(n: number) {
    this._totalSteps = Math.max(1, n);
    // If the current active step is greater than or equal to the new total steps,
    // set it to the new total steps minus one.
    if (this.activeStep >= this._totalSteps)
      this._activeStep.next(this._totalSteps - 1);
  }
  /**
   * Sets whether the stepper will allow skipping steps when moving forward.
   * If the allowForwardSkip is true, the stepper will allow skipping steps when moving forward.
   * @param allow Whether to allow skipping steps when moving forward.
   */
  setAllowForwardSkip(allow: boolean) {
    /**
     * Whether the stepper will allow skipping steps when moving forward.
     */
    this._allowForwardSkip = allow;
  }
  /**
   * Sets a validator function for a specific step index.
   * @param stepIndex The index of the step to set the validator for.
   * @param fn The validator function to set for the step index.
   */
  setValidator(stepIndex: number, fn: ValidatorFn) {
    /* Sets a validator function for a specific step index.
     * This method is used to set a validator function for a specific step index.
     * The validator function will be called with the value of the step index and will
     * return an object with a "error" property set to true if the validation fails.
     */
    this._validators.set(stepIndex, fn);
  }
  /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

  /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  /**
   * Marks a step as completed.
   * If the step index is greater than or equal to zero and less than the total number of steps,
   * it will be added to the set of completed steps.
   * @param stepIndex The index of the step to mark as completed.
   */
  markComplete(stepIndex: number) {
    if (stepIndex >= 0 && stepIndex < this._totalSteps) {
      // Add the step index to the set of completed steps.
      this._completed.add(stepIndex);
    }
  }
  /**
   * Checks if a step is complete.
   * @param stepIndex The index of the step to check.
   * @returns True if the step is complete, false otherwise.
   */
  isStepComplete(stepIndex: number): boolean {
    /**
     * Checks if a step is complete by checking if the step index is in the set of completed steps.
     * The set of completed steps is a Set<number> that stores the indices of the completed steps.
     * This method is used to check if a step is complete.
     */
    return this._completed.has(stepIndex);
  }
  /**
   * Marks a step as incomplete.
   * If the step index is in the set of completed steps, it will be removed from the set.
   * @param stepIndex The index of the step to mark as incomplete.
   */
  markIncomplete(stepIndex: number) {
    /**
     * If the step index is in the set of completed steps, it will be removed from the set.
     * This method is used to mark a step as incomplete.
     */
    this._completed.delete(stepIndex);
  }
  /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

  /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  private async canLeaveCurrent(): Promise<boolean> {
    const fn = this._validators.get(this.activeStep);
    if (!fn) return true;
    try {
      const res = fn(this.activeStep); // type is boolean | Observable<boolean> | Promise<boolean>
      if (typeof res === 'boolean') return res;
      if (res instanceof Promise) return await res.catch(() => false);
      return await firstValueFrom(res, { defaultValue: false });
    } catch {
      return false;
    }
  }

  private canGoForwardTo(target: number): boolean {
    if (this._allowForwardSkip) return true;
    // Check if all steps before the target are completed
    for (let i = 0; i < target; i++) {
      if (!this._completed.has(i)) return false;
    }
    return true;
  }
  /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

  /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  /**
   * Go to the next step in the stepper.
   * If the current step is the last step, it will not go to the next step.
   * It will also check if the current step is valid (using the validator function set for the current step) and
   * if all steps before the target are completed before going to the next step.
   * @returns {Promise<boolean>} - true if the step was changed, false otherwise
   */
  async next(): Promise<boolean> {
    if (this.activeStep >= this._totalSteps - 1) return false;
    const ok = await this.canLeaveCurrent();
    if (!ok) return false;
    const target = this.activeStep + 1;
    if (!this.canGoForwardTo(target)) return false;
    this._activeStep.next(target);
    return true;
  }

  /**
   * Go to the previous step in the stepper.
   * If the current step is 0, it will not go to the previous step.
   * @returns {boolean} - true if the step was changed, false otherwise
   */
  prev(): boolean {
    if (this.activeStep <= 0) return false;
    this._activeStep.next(this.activeStep - 1);
    return true;
  }

  /**
   * Go to a specific step in the stepper.
   * @param {number} index - index of the step to go to
   * @returns {Promise<boolean>} - true if the step was changed, false otherwise
   */
  async goTo(index: number): Promise<boolean> {
    if (index < 0 || index >= this._totalSteps || index === this.activeStep)
      return false;

    // If going forward, check if we can leave current and if we can go to target
    if (index > this.activeStep) {
      const ok = await this.canLeaveCurrent();
      if (!ok) return false;
      if (!this.canGoForwardTo(index)) return false;
    }
    this._activeStep.next(index);
    return true;
  }
  /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
}
