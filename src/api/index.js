'use strict';

var express = require('express');
var router = express.Router();

router.get('/todo', function(req, res) {
    res.json({ todos: [] });
});