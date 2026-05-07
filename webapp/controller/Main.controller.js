sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/model/Filter",
  "sap/ui/model/FilterOperator",
  "sap/m/MessageBox"
], function (Controller,Filter, FilterOperator, MessageBox) {
  "use strict";

  return Controller.extend("com.demo.controller.Main", {

    onInit: function () {
  //  Store current filter states
  this._sSearchText = "";
  this._sCategory = "";
},

    onItemPress: function (oEvent) {
      var oContext = oEvent.getSource().getBindingContext();
      var sPath = oContext.getPath();   // /products/0
      var iIndex = sPath.split("/")[2];

      this.getOwnerComponent()
        .getRouter()
        .navTo("detail", { index: iIndex });
    },

   onDeleteProduct: function (oEvent) {
  var oContext = oEvent.getSource().getBindingContext();
  var iIndex = oContext.getPath().split("/")[2];

  var oModel = this.getView().getModel();
  var aProducts = oModel.getProperty("/products");

  sap.m.MessageBox.confirm(
    "Are you sure you want to delete this product?",
    {
      actions: [
        sap.m.MessageBox.Action.OK,
        sap.m.MessageBox.Action.CANCEL
      ],
      emphasizedAction: sap.m.MessageBox.Action.OK,

      onClose: function (oAction) {
        if (oAction === sap.m.MessageBox.Action.OK) {
          aProducts.splice(iIndex, 1);
          oModel.setProperty("/products", aProducts);
        }
      }
    }
  );
},
onAddProduct: function () {
  this.getOwnerComponent()
    .getRouter()
    .navTo("detail", { index: "new" });
},
onSearch: function (oEvent) {
  this._sSearchText = oEvent.getParameter("newValue");
  this._applyFilters();
},

onCategoryFilter: function (oEvent) {
  this._sCategory = oEvent.getSource().getSelectedKey();
  this._applyFilters();
},

_applyFilters: function () {
  var oTable = this.byId("productTable");
  var oBinding = oTable.getBinding("items");

  var aFilters = [];

  // Search filter (by name)
  if (this._sSearchText) {
    aFilters.push(
      new sap.ui.model.Filter(
        "name",
        sap.ui.model.FilterOperator.Contains,
        this._sSearchText
      )
    );
  }

  // Category filter
  if (this._sCategory) {
    aFilters.push(
      new sap.ui.model.Filter(
        "category",
        sap.ui.model.FilterOperator.EQ,
        this._sCategory
      )
    );
  }

  oBinding.filter(aFilters);
},
onOpenFilter: function () {
  sap.m.MessageToast.show("Filter clicked");
}
  });
});