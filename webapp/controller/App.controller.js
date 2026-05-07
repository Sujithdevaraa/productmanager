sap.ui.define([
  "sap/ui/core/mvc/Controller",
  
"sap/ui/core/Fragment",
  "sap/ui/model/json/JSONModel"
], function (Controller,Fragment, JSONModel) {
  "use strict";
 
  return Controller.extend("com.demo.controller.App", {
 
    onEditProduct: function (oEvent) {
  // Get clicked item data
  var oContext = oEvent.getSource().getBindingContext();
  var oProduct = oContext.getObject();

  // Store index for later save
  this._iEditIndex = oContext.getPath().split("/")[2];

  // Create dialog once
  if (!this._oDialog) {
    this._oNameInput = new sap.m.Input();
    this._oPriceInput = new sap.m.Input({ type: "Number" });

    this._oDialog = new sap.m.Dialog({
      title: "Edit Product",
      content: [
        new sap.m.Label({ text: "Product Name" }),
        this._oNameInput,
        new sap.m.Label({ text: "Price" }),
        this._oPriceInput
      ],
      beginButton: new sap.m.Button({
        text: "Save",
        press: this.onSaveEditProduct.bind(this)
      }),
      endButton: new sap.m.Button({
        text: "Cancel",
        press: function () {
          this._oDialog.close();
        }.bind(this)
      })
    });

    this.getView().addDependent(this._oDialog);
  }

  // Pre‑fill values
  this._oNameInput.setValue(oProduct.name);
  this._oPriceInput.setValue(oProduct.price);

  // Open dialog
  this._oDialog.open();
},



onSaveEditProduct: function () {
  var oModel = this.getView().getModel();
  var aProducts = oModel.getProperty("/products");

  // Update product
  aProducts[this._iEditIndex] = {
    name: this._oNameInput.getValue(),
    price: parseInt(this._oPriceInput.getValue(), 10)
  };

  // Tell UI5 data changed
  oModel.setProperty("/products", aProducts);

  // Close dialog
  this._oDialog.close();
},
onCancelEditProduct: function () {
  this._oEditDialog.close();
},

    onAddProduct: function () {
  // Create dialog only once
  if (!this._oAddDialog) {
    this._oAddNameInput = new sap.m.Input();
    this._oAddPriceInput = new sap.m.Input({ type: "Number" });

    this._oAddDialog = new sap.m.Dialog({
      title: "Add Product",
      content: [
        new sap.m.Label({ text: "Product Name" }),
        this._oAddNameInput,
        new sap.m.Label({ text: "Price" }),
        this._oAddPriceInput
      ],
      beginButton: new sap.m.Button({
        text: "Add",
        press: this.onConfirmAddProduct.bind(this)
      }),
      endButton: new sap.m.Button({
        text: "Cancel",
        press: function () {
          this._oAddDialog.close();
        }.bind(this)
      })
    });

    this.getView().addDependent(this._oAddDialog);
  }

  // Clear old values before opening
  this._oAddNameInput.setValue("");
  this._oAddPriceInput.setValue("");

  this._oAddDialog.open();
},
onConfirmAddProduct: function () {
  var oModel = this.getView().getModel();
  var aProducts = oModel.getProperty("/products");

  aProducts.push({
    id: aProducts.length + 1,
    name: this._oAddNameInput.getValue(),
    price: parseInt(this._oAddPriceInput.getValue(), 10)
  });

  oModel.setProperty("/products", aProducts);

  this._oAddDialog.close();
}

 
  });
});