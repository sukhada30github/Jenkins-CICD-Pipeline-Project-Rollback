package com.example.demoapp;

import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.Test;

class DemoAppApplicationTests {

    @Test
    void healthIsUp() {
        assertEquals("UP", new DemoAppApplication().health().get("status"));
    }
}
