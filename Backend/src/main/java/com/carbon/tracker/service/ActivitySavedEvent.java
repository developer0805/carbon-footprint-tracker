package com.carbon.tracker.service;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public class ActivitySavedEvent {
    private final Long userId;
}