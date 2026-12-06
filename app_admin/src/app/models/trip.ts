/*
 * Developer: Justin Carlo Florida
 * Course: CS-465 Full Stack Development I
 * Module Six: Angular Single-Page Application
 * Description: Defines the structure of a travel package.
 */

export class Trip {

  // Optional MongoDB document identifier.
  _id?: string;

  // Define the properties of a travel package.
  code!: string;
  name!: string;
  length!: string;
  start!: string;
  resort!: string;
  perPerson!: string;
  image!: string;
  description!: string;

}